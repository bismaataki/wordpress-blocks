import { RichText } from '@wordpress/block-editor';

export default function save( { attributes } ) {

	const {
		name,
		position,
		testimonial,
		imageUrl,
		bgColor,
		textColor
	} = attributes;

	return (
		<div
			className="testimonial-block"
			style={ {
				backgroundColor: bgColor,
				color: textColor
			} }
		>

			{ imageUrl && (
				<img
					src={ imageUrl }
					alt="testimonial"
					style={ {
						width: '80px',
						height: '80px',
						borderRadius: '50%',
						objectFit: 'cover'
					} }
				/>
			) }

			<RichText.Content tagName="p" value={ testimonial } />
			<RichText.Content tagName="h4" value={ name } />
			<RichText.Content tagName="span" value={ position } />

		</div>
	);
}