import { checkSupport, createVM } from "./core/kernel";

export async function main() {
  const supportInfo = await checkSupport();
  if (!supportInfo.ok) {
    console.error(supportInfo.errorMessages);

    return;
  }

  const vm = await createVM();

  const result = await vm.exec("uname", ["-a"]);
  console.log(result);

  vm.write("sudo poweroff/n");
  await vm.exited;

  console.log("Finished");
}

await main();
