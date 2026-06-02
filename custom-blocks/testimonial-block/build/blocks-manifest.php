<?php
// This file is generated. Do not modify it manually.
return array(
	'testimonial-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/testimonial-block',
		'version' => '0.1.0',
		'title' => 'Testimonial Block',
		'category' => 'widgets',
		'icon' => 'format-quote',
		'description' => 'Testimonial block with image, name, position and text.',
		'supports' => array(
			'html' => false
		),
		'attributes' => array(
			'name' => array(
				'type' => 'string',
				'default' => ''
			),
			'position' => array(
				'type' => 'string',
				'default' => ''
			),
			'testimonial' => array(
				'type' => 'string',
				'default' => ''
			),
			'imageUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'bgColor' => array(
				'type' => 'string',
				'default' => 'yellow'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => 'red'
			)
		),
		'textdomain' => 'testimonial-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css'
	)
);
