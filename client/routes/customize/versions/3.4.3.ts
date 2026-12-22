import { Binding, NATIVE_ALL, Version } from '../types';
import type { BindingDefinition, BuildBindings } from '../types';

export default (prev: BuildBindings): BuildBindings => ({
  ...prev,
  version: Version.LWJGL343,
  byId: {
    ...prev.byId,
    [Binding.BGFX]: { ...(prev.byId[Binding.BGFX] as BindingDefinition), natives: NATIVE_ALL },
  },
});
