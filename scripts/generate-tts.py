"""Generate or verify the static speech library from the repository root."""
import argparse
import json
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
import subprocess

import numpy as np
import soundfile as sf


def init(model):
    global tts
    import sherpa_onnx as onnx
    config = onnx.OfflineTtsConfig()
    config.model.kokoro = onnx.OfflineTtsKokoroModelConfig(
        model=str(model / 'model.onnx'), voices=str(model / 'voices.bin'),
        tokens=str(model / 'tokens.txt'),
        lexicon=f"{model / 'lexicon-zh.txt'},{model / 'lexicon-us-en.txt'},scripts/lexicon-en.txt")
    config.silence_scale = 0.75
    if not config.validate():
        raise ValueError(model)
    tts = onnx.OfflineTts(config)


def generate(job):
    audio = tts.generate(job['spoken'], sid=job['sid'], speed=job['speed'])
    return encode(job, np.asarray(audio.samples), audio.sample_rate)


def encode(job, samples, rate):
    import lameenc
    path = Path(job['file'])
    peak = np.max(np.abs(samples))
    if not np.isfinite(peak) or peak < 0.01:
        raise ValueError(job)
    encoder = lameenc.Encoder()
    encoder.set_channels(1)
    encoder.set_in_sample_rate(rate)
    encoder.set_bit_rate(96 if 'speaker' in job else 64)
    encoder.set_quality(2)
    data = encoder.encode((samples * (27000 / peak)).astype('<i2').tobytes()) + encoder.flush()
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix('.tmp')
    temp.write_bytes(data)
    temp.replace(path)
    return f"{path} {len(samples)/rate:.2f}s {job['spoken']}"


def generate_questions(jobs, model, batch_size):
    import torch
    from qwen_tts import Qwen3TTSModel
    torch.set_num_threads(min(6, torch.get_num_threads()))
    torch.manual_seed(42)
    tts = Qwen3TTSModel.from_pretrained(str(model.resolve()), device_map='cpu',
                                         dtype=torch.float32, attn_implementation='sdpa')
    if tts.model.tts_model_size != '1b7' or tts.model.tts_model_type != 'custom_voice':
        raise ValueError('请使用 Qwen3-TTS-12Hz-1.7B-CustomVoice')
    jobs.sort(key=lambda job: len(job['spoken']))
    for start in range(0, len(jobs), batch_size):
        batch = jobs[start:start + batch_size]
        wavs, rate = tts.generate_custom_voice(
            text=[j['spoken'] for j in batch], language='Chinese',
            speaker=[j['speaker'] for j in batch], instruct=[j['instruct'] for j in batch],
            max_new_tokens=250)
        for job, samples in zip(batch, wavs, strict=True):
            print(encode(job, samples, rate), flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--model', type=Path)
    parser.add_argument('--qwen-model', type=Path)
    parser.add_argument('--batch-size', type=int, default=8)
    parser.add_argument('--workers', type=int, default=3)
    parser.add_argument('--check', action='store_true')
    parser.add_argument('--sample', action='store_true')
    args = parser.parse_args()
    jobs = json.loads(subprocess.check_output(['node', 'scripts/extract-tts.mjs']))
    if args.sample:
        jobs = [next(j for j in jobs if j.get('sid') == sid) for sid in (59, None, 0, 4)]
    missing = [j for j in jobs if not Path(j['file']).exists() and not args.check]
    questions = [j for j in missing if 'speaker' in j]
    other = [j for j in missing if 'speaker' not in j]
    if questions and (not args.qwen_model or not (args.qwen_model / 'config.json').is_file() or args.batch_size < 1):
        parser.error('需要 --qwen-model 指向本地 1.7B CustomVoice 目录，--batch-size 必须为正数')
    if other:
        if not args.model or not (args.model / 'model.onnx').is_file():
            parser.error('需要 --model 指向解压后的 kokoro-multi-lang-v1_1')
        with ProcessPoolExecutor(args.workers, initializer=init, initargs=(args.model,)) as pool:
            for result in pool.map(generate, other):
                print(result, flush=True)
    if questions:
        generate_questions(questions, args.qwen_model, args.batch_size)
    duration = 0
    for job in jobs:
        samples, rate = sf.read(job['file'])
        if len(samples) < rate * 0.25 or np.std(samples) < 0.002:
            raise ValueError(job)
        duration += len(samples) / rate
    if not args.sample:
        index = Path('audio/manifest.js')
        paths = {j['text']: j['file'] for j in jobs}
        content = 'window.VOICE_FILES = ' + json.dumps(paths, ensure_ascii=False, indent=2) + ';\n'
        if args.check:
            if index.read_text() != content:
                raise ValueError('朗读索引与题库不一致')
        else:
            index.write_text(content)
    print(f'{len(jobs)} 段语音，共 {duration:.1f} 秒')


if __name__ == '__main__':
    main()
