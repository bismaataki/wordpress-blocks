import { InnerBlocks, useBlockProps } from '@wordpress/block-editor';

export default function Edit() {
	const blockProps = useBlockProps({
		className: 'custom-accordion',
	});

	return (
		<div {...blockProps}>
			<InnerBlocks
				allowedBlocks={['custom-multi-blocks/accordion-item']}
				template={[
					['custom-multi-blocks/accordion-item']
				]}
			/>
		</div>
	);
}