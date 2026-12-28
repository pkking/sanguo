const tag = process.argv[2];
if (!/^v(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(tag)) {
  console.error('正式版本必须是 v主版本.次版本.修订号，例如 v1.0.0');
  process.exit(1);
}
