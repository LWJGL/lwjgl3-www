import { Binding, Native, Version } from '../types';
import type { BindingDefinition, BindingMap, BuildBindings } from '../types';

// Support for 32-bit architectures was dropped in 3.5.0
const is64bit = (native: Native) => native !== Native.LinuxARM32 && native !== Native.WindowsX86;

export default (prev: BuildBindings): BuildBindings => {
  const byId: BindingMap = {};
  Object.values(prev.byId).forEach((binding: BindingDefinition) => {
    byId[binding.id] =
      binding.natives === undefined ? binding : { ...binding, natives: binding.natives.filter(is64bit) };
  });

  // The LLVM natives were removed in 3.5.0
  const { natives: _, ...llvm } = byId[Binding.LLVM] as BindingDefinition;

  return {
    ...prev,
    version: Version.LWJGL350,
    alias: Version.Nightly,
    byId: {
      ...byId,
      [Binding.LLVM]: llvm,
    },
  };
};
