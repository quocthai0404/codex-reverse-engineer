import generatorModule from "@babel/generator";
import traverseModule from "@babel/traverse";

type GenerateFn = (...args: any[]) => any;
type TraverseFn = (...args: any[]) => any;

export const generate: GenerateFn =
  (generatorModule as unknown as { default?: GenerateFn }).default ??
  (generatorModule as unknown as GenerateFn);

export const traverse: TraverseFn =
  (traverseModule as unknown as { default?: TraverseFn }).default ??
  (traverseModule as unknown as TraverseFn);
