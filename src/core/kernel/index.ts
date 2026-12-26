import {
  checkSupport as checkUnkernelSupport,
  createKernel,
  directBackend,
  fetchDistro,
} from "unkernel/node";
import { DEFAULT_CPU_CORES, DEFAULT_MEMORY_MIB } from "../constants";
import type { KernelSupport } from "./types";

export async function checkSupport(): Promise<KernelSupport> {
  const { ok, problems } = await checkUnkernelSupport();

  return {
    ok,
    errorMessages: ok ? null : problems,
  };
}

export async function createVM() {
  const distro = await fetchDistro("debian");

  const vm = await createKernel({
    distro,
    memoryMiB: DEFAULT_MEMORY_MIB,
    cpus: DEFAULT_CPU_CORES,
    net: directBackend(),
    onProgress: ({ stage }) => {
      console.log(stage);
    },
  });

  return vm;
}
