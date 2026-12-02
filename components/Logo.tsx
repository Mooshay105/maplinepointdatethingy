import { SVGProps } from "react";

/** Props for the site logo. */
type LogoProps = SVGProps<SVGSVGElement> & {
	/** Width and height in pixels. */
	size?: number;
};

export function Logo({ size = 28, ...props }: LogoProps) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			width={size}
			height={size}
			viewBox="0 0 32 32"
			aria-hidden="true"
			{...props}
		>
			<rect width="32" height="32" rx="7" className="fill-panel-raised" />
			<path
				d="M6.5 11V17.5A6.5 6.5 0 0 0 13 24H16"
				fill="none"
				className="stroke-panel-foreground"
				strokeWidth={2.2}
				strokeLinecap="round"
				strokeDasharray="2.4 2.6"
			/>
			<circle cx="6.5" cy="7.5" r="2.5" className="fill-panel-raised stroke-panel-foreground" strokeWidth={2} />
			<path
				d="M14.5 7.5A2.5 2.5 0 0 1 17 5H25A2.5 2.5 0 0 1 27.5 7.5V17.5A2.5 2.5 0 0 1 25 20H23.6L21 24.8L18.4 20H17A2.5 2.5 0 0 1 14.5 17.5Z"
				className="fill-accent"
			/>
			<path d="M14.5 10H27.5" className="stroke-panel-raised" strokeWidth={1.6} />
			<path d="M18 3.5V6.5M24 3.5V6.5" className="stroke-panel-foreground" strokeWidth={1.8} strokeLinecap="round" />
			<rect x="17.2" y="12.2" width="2.6" height="2.6" rx="0.6" className="fill-panel-raised" opacity={0.35} />
			<rect x="22.2" y="12.2" width="2.6" height="2.6" rx="0.6" className="fill-panel-raised" opacity={0.35} />
			<rect x="17.2" y="15.4" width="2.6" height="2.6" rx="0.6" className="fill-panel-raised" opacity={0.35} />
			<rect x="22.2" y="15.4" width="2.6" height="2.6" rx="0.6" className="fill-panel-raised" />
		</svg>
	);
}
