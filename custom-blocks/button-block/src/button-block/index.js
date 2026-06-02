import { registerBlockType } from '@wordpress/blocks';
import {
	useBlockProps,
	RichText,
	InspectorControls,
} from '@wordpress/block-editor';

import {
	PanelBody,
	ColorPalette,
	TextControl,
	RangeControl,
} from '@wordpress/components';

import './style.scss';

registerBlockType('create-block/button-block', {
	edit: ({ attributes, setAttributes }) => {
		const {
			buttonText,
			buttonUrl,
			backgroundColor,
			textColor,
			borderRadius,
			paddingX,
			paddingY,
		} = attributes;

		const blockProps = useBlockProps();

		return (
			<>
				<InspectorControls>
					<PanelBody title="Button Settings">

						<TextControl
							label="Button URL"
							value={buttonUrl}
							onChange={(value) =>
								setAttributes({ buttonUrl: value })
							}
						/>

						<p>Background Color</p>
						<ColorPalette
							value={backgroundColor}
							onChange={(value) =>
								setAttributes({ backgroundColor: value })
							}
						/>

						<p>Text Color</p>
						<ColorPalette
							value={textColor}
							onChange={(value) =>
								setAttributes({ textColor: value })
							}
						/>

						<RangeControl
							label="Border Radius"
							value={borderRadius}
							min={0}
							max={50}
							onChange={(value) =>
								setAttributes({ borderRadius: value })
							}
						/>

						<RangeControl
							label="Padding X"
							value={paddingX}
							min={0}
							max={100}
							onChange={(value) =>
								setAttributes({ paddingX: value })
							}
						/>

						<RangeControl
							label="Padding Y"
							value={paddingY}
							min={0}
							max={100}
							onChange={(value) =>
								setAttributes({ paddingY: value })
							}
						/>

					</PanelBody>
				</InspectorControls>

				<div {...blockProps}>
					<a
						href={buttonUrl}
						style={{
							backgroundColor,
							color: textColor,
							borderRadius: `${borderRadius}px`,
							padding: `${paddingY}px ${paddingX}px`,
							display: 'inline-block',
							textDecoration: 'none',
							fontWeight: '600',
						}}
					>
						<RichText
							tagName="span"
							value={buttonText}
							onChange={(value) =>
								setAttributes({ buttonText: value })
							}
							placeholder="Button Text..."
						/>
					</a>
				</div>
			</>
		);
	},

	save: ({ attributes }) => {
		const {
			buttonText,
			buttonUrl,
			backgroundColor,
			textColor,
			borderRadius,
			paddingX,
			paddingY,
		} = attributes;

		return (
			<div>
				<a
					href={buttonUrl}
					style={{
						backgroundColor,
						color: textColor,
						borderRadius: `${borderRadius}px`,
						padding: `${paddingY}px ${paddingX}px`,
						display: 'inline-block',
						textDecoration: 'none',
						fontWeight: '600',
					}}
				>
					{buttonText}
				</a>
			</div>
		);
	},
});