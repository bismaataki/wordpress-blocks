import {
	RichText,
	MediaUpload,
	MediaUploadCheck,
	InspectorControls
} from '@wordpress/block-editor';

import { Button, PanelBody, ColorPalette } from '@wordpress/components';

export default function Edit( { attributes, setAttributes } ) {

	const {
		name,
		position,
		testimonial,
		imageUrl,
		bgColor,
		textColor
	} = attributes;

	return (
		<>
			{/* 🎨 SIDEBAR CONTROLS */}
			<InspectorControls>
				<PanelBody title="Colors" initialOpen={ true }>

					<p>Text Color</p>
					<ColorPalette
						value={ textColor }
						onChange={ ( color ) =>
							setAttributes( { textColor: color } )
						}
					/>

					<p>Background Color</p>
					<ColorPalette
						value={ bgColor }
						onChange={ ( color ) =>
							setAttributes( { bgColor: color } )
						}
					/>

				</PanelBody>
			</InspectorControls>

			{/* 🧱 BLOCK UI */}
			<div
				className="testimonial-block"
				style={ {
					backgroundColor: bgColor,
					color: textColor
				} }
			>

				{/* 🖼 IMAGE UPLOAD */}
				<MediaUploadCheck>
					<MediaUpload
						onSelect={ ( media ) =>
							setAttributes( { imageUrl: media.url } )
						}
						allowedTypes={ [ 'image' ] }
						render={ ( { open } ) => (
							<Button onClick={ open } variant="primary">
								{ imageUrl ? 'Change Image' : 'Upload Image' }
							</Button>
						) }
					/>
				</MediaUploadCheck>

				{ imageUrl && (
					<img
						src={ imageUrl }
						alt="testimonial"
						style={ {
							width: '80px',
							height: '80px',
							borderRadius: '50%',
							objectFit: 'cover',
							marginBottom: '10px'
						} }
					/>
				) }

				{/* 📝 TEXT */}
				<RichText
					tagName="p"
					placeholder="Write testimonial..."
					value={ testimonial }
					onChange={ ( val ) =>
						setAttributes( { testimonial: val } )
					}
				/>

				<RichText
					tagName="h4"
					placeholder="Client Name"
					value={ name }
					onChange={ ( val ) =>
						setAttributes( { name: val } )
					}
				/>

				<RichText
					tagName="span"
					placeholder="Position"
					value={ position }
					onChange={ ( val ) =>
						setAttributes( { position: val } )
					}
				/>

			</div>
		</>
	);
}