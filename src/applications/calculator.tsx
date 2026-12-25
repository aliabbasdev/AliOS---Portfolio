'use client'

import { useEffect, useReducer } from 'react'
import { Delete } from 'lucide-react'

type Operator = '+' | '-' | '×' | '÷'

type CalculatorState = {
    display: string
    accumulator: number | null
    operator: Operator | null
    waitingForOperand: boolean
    expression: string
}

type CalculatorAction =
    | { type: 'digit'; value: string }
    | { type: 'decimal' }
    | { type: 'operator'; value: Operator }
    | { type: 'equals' }
    | { type: 'clear' }
    | { type: 'backspace' }
    | { type: 'sign' }
    | { type: 'percent' }

const initialState: CalculatorState = {
    display: '0',
    accumulator: null,
    operator: null,
    waitingForOperand: false,
    expression: '',
}

function formatNumber(value: number): string {
    if (!Number.isFinite(value)) return 'Error'
    return String(Number(value.toPrecision(12)))
}

function calculate(left: number, right: number, operator: Operator): number {
    switch (operator) {
        case '+':
            return left + right
        case '-':
            return left - right
        case '×':
            return left * right
        case '÷':
            return right === 0 ? Number.NaN : left / right
    }
}

function calculatorReducer(state: CalculatorState, action: CalculatorAction): CalculatorState {
    switch (action.type) {
        case 'digit': {
            const display = state.waitingForOperand || state.display === 'Error'
                ? action.value
                : state.display === '0'
                    ? action.value
                    : state.display.length < 16
                        ? state.display + action.value
                        : state.display
            return { ...state, display, waitingForOperand: false, expression: '' }
        }
        case 'decimal':
            if (state.waitingForOperand || state.display === 'Error') {
                return { ...state, display: '0.', waitingForOperand: false, expression: '' }
            }
            return state.display.includes('.')
                ? state
                : { ...state, display: `${state.display}.`, expression: '' }
        case 'operator': {
            if (state.display === 'Error') return initialState
            const current = Number(state.display)
            let accumulator = current
            let display = state.display

            if (state.accumulator !== null && state.operator && !state.waitingForOperand) {
                accumulator = calculate(state.accumulator, current, state.operator)
                display = formatNumber(accumulator)
                if (display === 'Error') {
                    return { ...initialState, display, expression: '' }
                }
            } else if (state.accumulator !== null && state.waitingForOperand) {
                accumulator = state.accumulator
            }

            return {
                ...state,
                display,
                accumulator,
                operator: action.value,
                waitingForOperand: true,
                expression: `${formatNumber(accumulator)} ${action.value}`,
            }
        }
        case 'equals': {
            if (state.accumulator === null || state.operator === null || state.waitingForOperand) return state
            const result = calculate(state.accumulator, Number(state.display), state.operator)
            return {
                ...state,
                display: formatNumber(result),
                accumulator: null,
                operator: null,
                waitingForOperand: true,
                expression: `${formatNumber(state.accumulator)} ${state.operator} ${state.display} =`,
            }
        }
        case 'clear':
            return initialState
        case 'backspace':
            if (state.waitingForOperand || state.display === 'Error') return state
            return {
                ...state,
                display: state.display.length > 1 ? state.display.slice(0, -1) : '0',
                expression: '',
            }
        case 'sign':
            if (state.display === 'Error' || Number(state.display) === 0) return state
            return { ...state, display: formatNumber(-Number(state.display)), expression: '' }
        case 'percent':
            if (state.display === 'Error') return state
            return {
                ...state,
                display: formatNumber(Number(state.display) / 100),
                waitingForOperand: false,
                expression: '',
            }
    }
}

const keys: Array<{ label: string; action: CalculatorAction; style?: string }> = [
    { label: 'AC', action: { type: 'clear' }, style: 'bg-slate-700 text-slate-100 hover:bg-slate-600' },
    { label: '±', action: { type: 'sign' }, style: 'bg-slate-700 text-slate-100 hover:bg-slate-600' },
    { label: '%', action: { type: 'percent' }, style: 'bg-slate-700 text-slate-100 hover:bg-slate-600' },
    { label: '÷', action: { type: 'operator', value: '÷' }, style: 'bg-violet-500 text-white hover:bg-violet-400' },
    { label: '7', action: { type: 'digit', value: '7' } },
    { label: '8', action: { type: 'digit', value: '8' } },
    { label: '9', action: { type: 'digit', value: '9' } },
    { label: '×', action: { type: 'operator', value: '×' }, style: 'bg-violet-500 text-white hover:bg-violet-400' },
    { label: '4', action: { type: 'digit', value: '4' } },
    { label: '5', action: { type: 'digit', value: '5' } },
    { label: '6', action: { type: 'digit', value: '6' } },
    { label: '−', action: { type: 'operator', value: '-' }, style: 'bg-violet-500 text-white hover:bg-violet-400' },
    { label: '1', action: { type: 'digit', value: '1' } },
    { label: '2', action: { type: 'digit', value: '2' } },
    { label: '3', action: { type: 'digit', value: '3' } },
    { label: '+', action: { type: 'operator', value: '+' }, style: 'bg-violet-500 text-white hover:bg-violet-400' },
]

export default function Calculator() {
    const [state, dispatch] = useReducer(calculatorReducer, initialState)

    useEffect(() => {
        function handleKeyDown(event: KeyboardEvent) {
            const { key } = event
            if (/^\d$/.test(key)) dispatch({ type: 'digit', value: key })
            else if (key === '.' || key === ',') dispatch({ type: 'decimal' })
            else if (key === '+' || key === '-') dispatch({ type: 'operator', value: key })
            else if (key === '*') dispatch({ type: 'operator', value: '×' })
            else if (key === '/') dispatch({ type: 'operator', value: '÷' })
            else if (key === 'Enter' || key === '=') dispatch({ type: 'equals' })
            else if (key === 'Backspace') dispatch({ type: 'backspace' })
            else if (key === 'Escape' || key === 'Delete') dispatch({ type: 'clear' })
            else return
            event.preventDefault()
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [])

    return (
        <div className="flex min-h-130 w-full items-center justify-center p-4 md:h-full md:min-h-0 md:p-0">
            <section
                aria-label="Calculator"
                className="w-full max-w-90 rounded-3xl border border-white/10 bg-slate-900 p-5 shadow-2xl shadow-black/30 md:grid md:h-full md:min-h-0 md:w-full md:max-w-none md:grid-rows-[minmax(0,2fr)_minmax(0,3fr)_auto] md:gap-4 md:rounded-none md:border-0 md:p-6 md:shadow-none"
            >
                <div className="mb-5 flex min-h-32 min-w-0 flex-col items-end justify-end overflow-hidden rounded-2xl bg-slate-950/80 px-5 py-4 md:mb-0 md:min-h-0 md:px-4 md:py-0">
                    <div className="flex w-full items-center justify-between gap-3">
                        <p aria-live="polite" className="min-w-0 flex-1 truncate text-right text-sm text-slate-400">
                            {state.expression || '\u00a0'}
                        </p>
                        <button
                            type="button"
                            aria-label="Backspace"
                            onClick={() => dispatch({ type: 'backspace' })}
                            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                        >
                            <Delete size={18} aria-hidden="true" />
                        </button>
                    </div>
                    <output
                        aria-live="polite"
                        className={`w-full overflow-hidden text-ellipsis whitespace-nowrap text-right font-light tracking-tight text-white ${state.display.length > 10 ? 'text-3xl md:text-xl' : 'text-5xl md:text-2xl'}`}
                    >
                        {state.display}
                    </output>
                </div>

                <div className="grid grid-cols-4 gap-3 md:min-h-0 md:grid-rows-5 md:gap-2">
                    {keys.map(({ label, action, style = '' }) => (
                        <button
                            key={label}
                            type="button"
                            onClick={() => dispatch(action)}
                            className={`aspect-square rounded-2xl text-xl font-medium transition duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 md:aspect-auto md:h-full md:text-4xl ${style || 'bg-slate-800 text-white hover:bg-slate-700'}`}
                        >
                            {label}
                        </button>
                    ))}
                    <button
                        type="button"
                        onClick={() => dispatch({ type: 'digit', value: '0' })}
                        className="col-span-2 rounded-2xl bg-slate-800 text-xl font-medium text-white transition hover:bg-slate-700 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 md:h-full md:text-4xl"
                    >
                        0
                    </button>
                    <button
                        type="button"
                        onClick={() => dispatch({ type: 'decimal' })}
                        aria-label="Decimal point"
                        className="aspect-square rounded-2xl bg-slate-800 text-xl font-medium text-white transition hover:bg-slate-700 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 md:aspect-auto md:h-full md:text-4xl"
                    >
                        .
                    </button>
                    <button
                        type="button"
                        onClick={() => dispatch({ type: 'equals' })}
                        aria-label="Equals"
                        className="aspect-square rounded-2xl bg-violet-500 text-xl font-semibold text-white transition hover:bg-violet-400 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300 md:aspect-auto md:h-full md:text-4xl"
                    >
                        =
                    </button>
                </div>
                <p className="mt-4 text-center text-xs text-slate-500 md:mt-0">Keyboard supported</p>
            </section>
        </div>
    )
}
