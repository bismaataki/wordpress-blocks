<?php
// This file is generated. Do not modify it manually.
return array(
	'service-card-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/service-card-block',
		'version' => '0.1.0',
		'title' => 'Service Card',
		'category' => 'widgets',
		'icon' => 'screenoptions',
		'description' => 'Service card block with icon, title and description.',
		'supports' => array(
			'html' => false
		),
		'attributes' => array(
			'icon' => array(
				'type' => 'string',
				'default' => ''
			),
			'title' => array(
				'type' => 'string',
				'default' => 'Service Title'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Short service description goes here.'
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#111111'
			),
			'borderRadius' => array(
				'type' => 'number',
				'default' => 12
			)
		),
		'textdomain' => 'service-card-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css'
	)
);
