import type { IconExportName, IconName } from './icon-names.generated';

export type { IconExportName, IconName };

export type IconDefinition = string;

export type IconRegistry = Partial<Record<IconExportName, IconDefinition>>;

type RemoveIconPrefix<S extends string> = S extends `Icon${infer Rest}`
  ? Rest
  : S;

type PascalCaseToKebabCase<
  S extends string,
  IsRest extends boolean = false,
> = S extends `${infer P1}${infer P2}`
  ? P1 extends Uppercase<P1>
    ? `${IsRest extends true ? '-' : ''}${Lowercase<P1>}${PascalCaseToKebabCase<
        P2,
        true
      >}`
    : `${P1}${PascalCaseToKebabCase<P2, true>}`
  : Lowercase<S>;

export type IconNameFromRegistry<T extends IconRegistry> =
  PascalCaseToKebabCase<RemoveIconPrefix<Extract<keyof T, string>>>;
