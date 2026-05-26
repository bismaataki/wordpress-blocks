<?php
/**
 * Plugin Name: Custom Multi Blocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function custom_multi_blocks_init() {

	register_block_type( __DIR__ . '/build/accordion' );
	register_block_type( __DIR__ . '/build/accordion-item' );

}

add_action( 'init', 'custom_multi_blocks_init' );