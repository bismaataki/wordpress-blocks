import {
	useBlockProps,
	RichText,
	InnerBlocks
} from '@wordpress/block-editor';

export default function Edit({ attributes, setAttributes }) {

	const { heading } = attributes;

	return (
		<div {...useBlockProps({
			className: 'accordion-item'
		})}>

			<RichText
				tagName="h3"
				value={heading}
				onChange={(value) =>
					setAttributes({ heading: value })
				}
				placeholder="Accordion Heading"
				className="accordion-title"
			/>

			<div className="accordion-content">
				<InnerBlocks />
			</div>

		</div>
	);
}