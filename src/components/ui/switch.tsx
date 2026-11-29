type SwitchProps = {
	checked: boolean;
	onChange: (checked: boolean) => void;
	label: string;
	disabled?: boolean;
};

export function Switch({ checked, onChange, label, disabled }: SwitchProps) {
	return (
		<button
			type="button"
			role="switch"
			aria-checked={checked}
			aria-label={label}
			disabled={disabled}
			onClick={() => onChange(!checked)}
			className="flex h-control shrink-0 items-center focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 disabled:opacity-50"
		>
			<span
				className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${checked ? "bg-accent" : "bg-slate-300"}`}
			>
				<span
					className={`inline-block size-3 rounded-full bg-white transition-transform ${checked ? "translate-x-5" : "translate-x-1"}`}
				/>
			</span>
		</button>
	);
}
