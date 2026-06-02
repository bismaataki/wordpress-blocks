import {
	useBlockProps,
	RichText,
	InnerBlocks
} from '@wordpress/block-editor';

export default function save({ attributes }) {

	const { heading } = attributes;

	return (
		<div {...useBlockProps.save({
			className: 'accordion-item'
		})}>

			<RichText.Content
				tagName="h3"
				value={heading}
				className="accordion-title"
			/>

			<div className="accordion-content">
				<InnerBlocks.Content />
			</div>

		</div>
	);
}