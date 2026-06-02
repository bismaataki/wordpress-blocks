<?php
// This file is generated. Do not modify it manually.
return array(
	'button-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/button-block',
		'version' => '0.1.0',
		'title' => 'Button Block',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'textdomain' => 'button-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js',
		'attributes' => array(
			'buttonText' => array(
				'type' => 'string',
				'default' => 'Click Me'
			),
			'buttonUrl' => array(
				'type' => 'string',
				'default' => '#'
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#000000'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'borderRadius' => array(
				'type' => 'number',
				'default' => 10
			),
			'paddingX' => array(
				'type' => 'number',
				'default' => 20
			),
			'paddingY' => array(
				'type' => 'number',
				'default' => 12
			)
		)
	)
);
