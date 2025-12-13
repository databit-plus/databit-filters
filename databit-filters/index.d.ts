import { JSX } from 'solid-js';
import { MountableElement } from 'solid-js/web';

export declare function boolean(): BooleanValueType;

export declare interface BooleanValueType extends ValueTypeBase {
    kind: ValueTypeKind.Boolean;
}

export declare function canBeBoolean(valueType: ValueType): boolean;

export declare function canBeFloat(valueType: ValueType): boolean;

export declare function canBeInteger(valueType: ValueType): boolean;

export declare function canBeString(valueType: ValueType): boolean;

export declare interface CreateDatabitFiltersResult {
    updateProps: <T extends Partial<FiltersProps>>(props: T) => void;
    updateProp: <T extends keyof FiltersProps>(prop: T, value: FiltersProps[T]) => void;
    dispose: () => void;
}

export declare function createFilters(target: FiltersMountableElement, props?: FiltersProps): CreateDatabitFiltersResult;

export declare function DatabitFilters(props: FiltersProps): JSX.Element;

export declare type FiltersMountableElement = MountableElement;

export declare interface FiltersOnValueChangeParams {
    value: string;
    output: FiltersOutput | null;
}

export declare type FiltersOutput = FiltersOutputLogic | FiltersOutputCondition;

export declare interface FiltersOutputBase {
    type: FiltersOutputType;
}

export declare interface FiltersOutputCondition extends FiltersOutputBase {
    type: 'condition';
    variable: string;
    operator: string;
    value: string;
}

export declare interface FiltersOutputLogic extends FiltersOutputBase {
    type: 'logic';
    operator: string;
    children: FiltersOutput[];
}

export declare type FiltersOutputType = 'logic' | 'condition';

export declare abstract class FiltersOutputVisitor<Ctx = unknown, Result = void> {
    abstract visitLogicNode(node: FiltersOutputLogic, ctx: Ctx): Result;
    abstract visitConditionNode(node: FiltersOutputCondition, ctx: Ctx): Result;
    visitNode(node: FiltersOutput, ctx: Ctx): Result;
}

export declare interface FiltersProps {
    value?: string;
    placeholder?: string;
    errorMessage?: string;
    onValueChange?: (params: FiltersOnValueChangeParams) => void;
    variableCompletionsFn?: (search: string) => string[];
    valueCompletionsFn?: (search: string, variable: string) => string[];
    variables?: Record<string, ValueType>;
}

export declare function float(): FloatValueType;

export declare interface FloatValueType extends ValueTypeBase {
    kind: ValueTypeKind.Float;
}

export declare function getValueTypeKinds(valueType: ValueType): ValueTypeKind[];

export declare function integer(): IntegerValueType;

export declare interface IntegerValueType extends ValueTypeBase {
    kind: ValueTypeKind.Integer;
}

export declare type SingleValueType = IntegerValueType | FloatValueType | StringValueType | BooleanValueType;

export declare function string(): StringValueType;

export declare function stringifyValueType(valueType: ValueType): string;

export declare interface StringValueType extends ValueTypeBase {
    kind: ValueTypeKind.String;
}

export declare type ValueType = SingleValueType | SingleValueType[];

export declare interface ValueTypeBase {
    kind: ValueTypeKind;
}

export declare enum ValueTypeKind {
    Integer = "integer",
    Float = "float",
    String = "string",
    Boolean = "boolean"
}

export { }
