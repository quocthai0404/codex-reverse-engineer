declare module "astring" {
  export interface GenerateOptions {
    comments?: boolean;
    generator?: Record<string, unknown>;
    indent?: string;
    lineEnd?: string;
    startingIndentLevel?: number;
  }

  export function generate(node: unknown, options?: GenerateOptions): string;
}
