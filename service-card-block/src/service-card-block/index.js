import { registerBlockType } from '@wordpress/blocks';
import {
	useBlockProps,
	RichText,
	InspectorControls,
} from '@wordpress/block-editor';

import {
	PanelBody,
	ColorPalette,
	RangeControl,
	TextControl,
} from '@wordpress/components';

import './style.scss';

registerBlockType('create-block/service-card-block', {
	edit: ({ attributes, setAttributes }) => {
		const {
			icon,
			title,
			description,
			backgroundColor,
			textColor,
			borderRadius,
		} = attributes;

		const blockProps = useBlockProps({
			style: {
				backgroundColor,
				color: textColor,
				borderRadius: `${borderRadius}px`,
				padding: '30px',
				textAlign: 'center',
				boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
			},
		});

		return (
			<>
				<InspectorControls>
					<PanelBody title="Service Settings">

						<TextControl
							label="Icon Name (Dashicons)"
							help="Example: star-filled, heart, yes, admin-site"
							value={icon}
							onChange={(value) =>
								setAttributes({ icon: value })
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

					</PanelBody>
				</InspectorControls>

				<div {...blockProps}>
					
					{/* ICON */}
					<div style={{ fontSize: '40px', marginBottom: '10px' }}>
						<span className={`dashicons dashicons-${icon}`}></span>
					</div>

					{/* TITLE */}
					<RichText
						tagName="h3"
						value={title}
						onChange={(value) =>
							setAttributes({ title: value })
						}
						placeholder="Service Title..."
					/>

					{/* DESCRIPTION */}
					<RichText
						tagName="p"
						value={description}
						onChange={(value) =>
							setAttributes({ description: value })
						}
						placeholder="Service description..."
					/>
				</div>
			</>
		);
	},

	save: ({ attributes }) => {
		const {
			icon,
			title,
			description,
			backgroundColor,
			textColor,
			borderRadius,
		} = attributes;

		const blockProps = useBlockProps.save({
			style: {
				backgroundColor,
				color: textColor,
				borderRadius: `${borderRadius}px`,
				padding: '30px',
				textAlign: 'center',
				boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
			},
		});

		return (
			<div {...blockProps}>
				
				{/* ICON */}
				<div style={{ marginBottom: '10px' }}>
	<span
		className={`dashicons dashicons-${icon}`}
		style={{
			fontSize: '70px',
			width: '70px',
			height: '70px',
			display: 'inline-block',
			lineHeight: '70px',
		}}
	></span>
</div>

				<h3>{title}</h3>
				<p>{description}</p>
			</div>
		);
	},
});