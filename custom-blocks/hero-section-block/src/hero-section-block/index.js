import { registerBlockType } from '@wordpress/blocks';
import {
	useBlockProps,
	RichText,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';

import {
	PanelBody,
	ColorPalette,
	TextControl,
	Button,
} from '@wordpress/components';

import './style.scss';

registerBlockType('create-block/hero-section-block', {
	edit: ({ attributes, setAttributes }) => {
		const {
			heading,
			description,
			buttonText,
			buttonUrl,
			backgroundColor,
			textColor,
			buttonColor,
			buttonTextColor,
			imageUrl,
		} = attributes;

		const blockProps = useBlockProps({
			style: {
				backgroundColor,
				color: textColor,
				padding: '100px 20px',
				textAlign: 'center',
			},
		});

		return (
			<>
				<InspectorControls>
					<PanelBody title="Hero Settings">

						<p>Background Color</p>
						<ColorPalette
							value={backgroundColor}
							onChange={(value) =>
								setAttributes({
									backgroundColor: value,
								})
							}
						/>

						<p>Text Color</p>
						<ColorPalette
							value={textColor}
							onChange={(value) =>
								setAttributes({
									textColor: value,
								})
							}
						/>

						<p>Button Color</p>
						<ColorPalette
							value={buttonColor}
							onChange={(value) =>
								setAttributes({
									buttonColor: value,
								})
							}
						/>

						<p>Button Text Color</p>
						<ColorPalette
							value={buttonTextColor}
							onChange={(value) =>
								setAttributes({
									buttonTextColor: value,
								})
							}
						/>

						<TextControl
							label="Button URL"
							value={buttonUrl}
							onChange={(value) =>
								setAttributes({
									buttonUrl: value,
								})
							}
						/>

					</PanelBody>
				</InspectorControls>

				<div {...blockProps}>
					
					{/* IMAGE UPLOAD */}
					<MediaUploadCheck>
						<MediaUpload
							onSelect={(media) =>
								setAttributes({
									imageUrl: media.url,
								})
							}
							allowedTypes={['image']}
							render={({ open }) => (
								<Button
									onClick={open}
									variant="primary"
									style={{ marginBottom: '20px' }}
								>
									Upload Hero Image
								</Button>
							)}
						/>
					</MediaUploadCheck>

					{imageUrl && (
						<img
							src={imageUrl}
							alt="hero"
							style={{
								maxWidth: '400px',
								borderRadius: '12px',
								marginBottom: '20px',
							}}
						/>
					)}

					{/* HEADING */}
					<RichText
						tagName="h1"
						value={heading}
						onChange={(value) =>
							setAttributes({
								heading: value,
							})
						}
						placeholder="Hero Heading..."
					/>

					{/* DESCRIPTION */}
					<RichText
						tagName="p"
						value={description}
						onChange={(value) =>
							setAttributes({
								description: value,
							})
						}
						placeholder="Hero Description..."
					/>

					{/* BUTTON */}
					<a
						href={buttonUrl}
						className="hero-btn"
						style={{
							backgroundColor: buttonColor,
							color: buttonTextColor,
						}}
					>
						<RichText
							tagName="span"
							value={buttonText}
							onChange={(value) =>
								setAttributes({
									buttonText: value,
								})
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
			heading,
			description,
			buttonText,
			buttonUrl,
			backgroundColor,
			textColor,
			buttonColor,
			buttonTextColor,
			imageUrl,
		} = attributes;

		const blockProps = useBlockProps.save({
			style: {
				backgroundColor,
				color: textColor,
				padding: '100px 20px',
				textAlign: 'center',
			},
		});

		return (
			<div {...blockProps}>
				
				{imageUrl && (
					<img
						src={imageUrl}
						alt="hero"
						style={{
							maxWidth: '400px',
							borderRadius: '12px',
							marginBottom: '20px',
						}}
					/>
				)}

				<h1>{heading}</h1>
				<p>{description}</p>

				<a
					href={buttonUrl}
					className="hero-btn"
					style={{
						backgroundColor: buttonColor,
						color: buttonTextColor,
					}}
				>
					{buttonText}
				</a>
			</div>
		);
	},
});