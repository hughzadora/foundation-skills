const paths = Bun.argv.slice(2);
const result = await Bun.spawn(["rumdl", "check", ...(paths.length > 0 ? paths : ["."])], {
  stdin: "inherit",
  stdout: "inherit",
  stderr: "inherit",
}).exited;
process.exit(result);
