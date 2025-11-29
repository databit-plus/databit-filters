import * as _databit_filters from '@databit/filters';
import { CreateDatabitFiltersResult, FiltersProps } from '@databit/filters';
import * as _angular_core from '@angular/core';
import { OnInit, OnDestroy, ElementRef } from '@angular/core';

declare class DatabitFilters implements OnInit, OnDestroy {
    rootEl: _angular_core.Signal<ElementRef<HTMLDivElement> | undefined>;
    filters: CreateDatabitFiltersResult | undefined;
    placeholder: _angular_core.InputSignal<string | undefined>;
    variables: _angular_core.InputSignal<Record<string, _databit_filters.ValueType> | undefined>;
    variableCompletionsFn: _angular_core.InputSignal<((search: string) => string[]) | undefined>;
    valueCompletionsFn: _angular_core.InputSignal<((search: string, variable: string) => string[]) | undefined>;
    errorMessage: _angular_core.InputSignal<string | undefined>;
    onValueChange: _angular_core.InputSignal<((params: _databit_filters.FiltersOnValueChangeParams) => void) | undefined>;
    value: _angular_core.InputSignal<string | undefined>;
    filtersProps: _angular_core.Signal<FiltersProps>;
    constructor();
    ngOnInit(): void;
    ngOnDestroy(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<DatabitFilters, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<DatabitFilters, "databit-filters", never, { "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; "variables": { "alias": "variables"; "required": false; "isSignal": true; }; "variableCompletionsFn": { "alias": "variableCompletionsFn"; "required": false; "isSignal": true; }; "valueCompletionsFn": { "alias": "valueCompletionsFn"; "required": false; "isSignal": true; }; "errorMessage": { "alias": "errorMessage"; "required": false; "isSignal": true; }; "onValueChange": { "alias": "onValueChange"; "required": false; "isSignal": true; }; "value": { "alias": "value"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

export { DatabitFilters };
