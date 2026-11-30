import Select, {
  components as rsComponents,
  type ClassNamesConfig,
  type ClearIndicatorProps,
  type DropdownIndicatorProps,
  type GroupBase,
  type MultiValueRemoveProps,
  type OptionProps,
  type Props as SelectProps,
  type SelectComponentsConfig,
  type StylesConfig,
  type Theme,
} from "react-select";
import CreatableSelect, { type CreatableProps } from "react-select/creatable";
import { CheckIcon, ChevronDownIcon, Loader2Icon, XIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/*
 * react-select themed to match the shadcn/ui Input, SelectTrigger and
 * SelectContent primitives.
 *
 * `unstyled` drops react-select's visual styles, but it still injects a few
 * layout styles through Emotion (min-height, z-index...). Emotion's CSS is not
 * in a cascade layer, so it beats Tailwind v4 utilities; those values are set
 * through `theme`/`styles` below instead of class names.
 */

type AnyClassNames = Record<string, ((state: never) => string) | undefined>;

function getClassNames<
  Option,
  IsMulti extends boolean,
  Group extends GroupBase<Option>,
>(): ClassNamesConfig<Option, IsMulti, Group> {
  return {
    container: () => "w-full",
    control: ({ isFocused, isDisabled, selectProps }) =>
      cn(
        "w-full rounded-md border border-input bg-transparent py-0.5 pr-1 pl-2.5 text-base shadow-xs transition-[color,box-shadow] md:text-sm dark:bg-input/30",
        isFocused && "border-ring ring-3 ring-ring/50",
        isDisabled && "cursor-not-allowed opacity-50",
        selectProps["aria-invalid"] &&
          "border-destructive ring-3 ring-destructive/20 dark:border-destructive/50 dark:ring-destructive/40",
      ),
    valueContainer: ({ isMulti, hasValue }) =>
      cn("gap-1", isMulti && hasValue && "py-0.5"),
    placeholder: () => "truncate text-muted-foreground",
    singleValue: () => "truncate text-foreground",
    input: () => "text-foreground",
    indicatorsContainer: () => "gap-0.5",
    indicatorSeparator: () => "hidden",
    clearIndicator: () =>
      "rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground",
    dropdownIndicator: ({ isFocused }) =>
      cn(
        "rounded-sm p-1 text-muted-foreground transition-colors hover:text-foreground",
        isFocused && "text-foreground",
      ),
    loadingIndicator: () => "p-1 text-muted-foreground",
    multiValue: () =>
      "items-center gap-0.5 rounded-sm bg-secondary pl-1.5 text-secondary-foreground",
    multiValueLabel: () => "py-0.5 text-xs font-medium",
    multiValueRemove: () =>
      "rounded-r-sm px-1 py-1 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive",
    menu: ({ placement }) =>
      cn(
        "overflow-hidden rounded-md bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 animate-in fade-in-0 zoom-in-95 duration-100",
        placement === "top"
          ? "mb-1 slide-in-from-bottom-2"
          : "mt-1 slide-in-from-top-2",
      ),
    menuList: () => "p-1",
    group: () => "py-1",
    groupHeading: () => "px-2 py-1.5 text-xs text-muted-foreground",
    option: ({ isFocused, isSelected, isDisabled }) =>
      cn(
        "relative flex! w-full items-center rounded-sm py-1.5 pr-8 pl-2 text-sm select-none",
        isFocused && "bg-accent text-accent-foreground",
        isSelected && "font-medium",
        isDisabled && "pointer-events-none opacity-50",
      ),
    noOptionsMessage: () => "px-2 py-6 text-center text-sm text-muted-foreground",
    loadingMessage: () => "px-2 py-6 text-center text-sm text-muted-foreground",
  };
}

/** Combine our class names with any `classNames` passed by the caller. */
function mergeClassNames<
  Option,
  IsMulti extends boolean,
  Group extends GroupBase<Option>,
>(
  overrides?: ClassNamesConfig<Option, IsMulti, Group>,
): ClassNamesConfig<Option, IsMulti, Group> {
  const base = getClassNames<Option, IsMulti, Group>();
  if (!overrides) return base;

  const baseMap = base as AnyClassNames;
  const overrideMap = overrides as AnyClassNames;
  const merged: AnyClassNames = { ...baseMap };

  for (const key of Object.keys(overrideMap)) {
    const ours = baseMap[key];
    const theirs = overrideMap[key];
    merged[key] = (state: never) => cn(ours?.(state), theirs?.(state));
  }

  return merged as ClassNamesConfig<Option, IsMulti, Group>;
}

function getStyles<
  Option,
  IsMulti extends boolean,
  Group extends GroupBase<Option>,
>(
  overrides?: StylesConfig<Option, IsMulti, Group>,
): StylesConfig<Option, IsMulti, Group> {
  return {
    ...overrides,
    // Sit above dialogs/sheets (z-50) and stay clickable when Radix disables
    // pointer events on <body> for modal content.
    menu: (base, props) => {
      const styles = { ...base, zIndex: 50 };
      return overrides?.menu ? overrides.menu(styles, props) : styles;
    },
    menuPortal: (base, props) => {
      const styles = { ...base, zIndex: 50, pointerEvents: "auto" as const };
      return overrides?.menuPortal
        ? overrides.menuPortal(styles, props)
        : styles;
    },
  };
}

const theme = (base: Theme): Theme => ({
  ...base,
  spacing: { ...base.spacing, controlHeight: 36, menuGutter: 4 },
});

function DropdownIndicator<
  Option,
  IsMulti extends boolean,
  Group extends GroupBase<Option>,
>(props: DropdownIndicatorProps<Option, IsMulti, Group>) {
  return (
    <rsComponents.DropdownIndicator {...props}>
      <ChevronDownIcon className="size-4" />
    </rsComponents.DropdownIndicator>
  );
}

function ClearIndicator<
  Option,
  IsMulti extends boolean,
  Group extends GroupBase<Option>,
>(props: ClearIndicatorProps<Option, IsMulti, Group>) {
  return (
    <rsComponents.ClearIndicator {...props}>
      <XIcon className="size-4" />
    </rsComponents.ClearIndicator>
  );
}

function MultiValueRemove<
  Option,
  IsMulti extends boolean,
  Group extends GroupBase<Option>,
>(props: MultiValueRemoveProps<Option, IsMulti, Group>) {
  return (
    <rsComponents.MultiValueRemove {...props}>
      <XIcon className="size-3" />
    </rsComponents.MultiValueRemove>
  );
}

function LoadingIndicator() {
  return (
    <div className="flex items-center p-1 text-muted-foreground">
      <Loader2Icon className="size-4 animate-spin" />
    </div>
  );
}

function OptionItem<
  Option,
  IsMulti extends boolean,
  Group extends GroupBase<Option>,
>(props: OptionProps<Option, IsMulti, Group>) {
  return (
    <rsComponents.Option {...props}>
      <span className="truncate">{props.children}</span>
      {props.isSelected && (
        <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
          <CheckIcon className="size-4" />
        </span>
      )}
    </rsComponents.Option>
  );
}

function getComponents<
  Option,
  IsMulti extends boolean,
  Group extends GroupBase<Option>,
>(
  overrides?: SelectComponentsConfig<Option, IsMulti, Group>,
): SelectComponentsConfig<Option, IsMulti, Group> {
  return {
    DropdownIndicator,
    ClearIndicator,
    MultiValueRemove,
    LoadingIndicator,
    Option: OptionItem,
    ...overrides,
  };
}

export function SearchSelect<
  Option,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>,
>({
  classNames,
  styles,
  components,
  ...props
}: SelectProps<Option, IsMulti, Group>) {
  return (
    <Select<Option, IsMulti, Group>
      unstyled
      theme={theme}
      menuPlacement="auto"
      classNamePrefix="rs"
      classNames={mergeClassNames(classNames)}
      styles={getStyles(styles)}
      components={getComponents(components)}
      {...props}
    />
  );
}

export function SearchCreatableSelect<
  Option,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>,
>({
  classNames,
  styles,
  components,
  ...props
}: CreatableProps<Option, IsMulti, Group>) {
  return (
    <CreatableSelect<Option, IsMulti, Group>
      unstyled
      theme={theme}
      menuPlacement="auto"
      classNamePrefix="rs"
      classNames={mergeClassNames(classNames)}
      styles={getStyles(styles)}
      components={getComponents(components)}
      {...props}
    />
  );
}
