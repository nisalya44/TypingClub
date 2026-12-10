export function startSelection(current) { return { current, draft: current }; }
export function chooseBackground(state, draft) { return { ...state, draft }; }
export function confirmSelection(state) { return { current: state.draft, draft: state.draft }; }
export function cancelSelection(state) { return { ...state, draft: state.current }; }
