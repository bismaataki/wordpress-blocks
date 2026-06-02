<?php
/**
 * Plugin Name: Custom Blocks
 * Version: 1.0
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function custom_blocks_register_blocks() {

	register_block_type( __DIR__ . '/button-block/build/button-block' );

	register_block_type( __DIR__ . '/testimonial-block/build/testimonial-block' );

	register_block_type( __DIR__ . '/service-card-block/build/service-card-block' );

	register_block_type( __DIR__ . '/custom-multi-blocks/build/accordion' );

	register_block_type( __DIR__ . '/custom-multi-blocks/build/accordion-item' );

    register_block_type( __DIR__ . '/hero-section-block/build/hero-section-block' );

    register_block_type( __DIR__ . '/my-first-block/build/my-first-block' );

}

add_action( 'init', 'custom_blocks_register_blocks' );