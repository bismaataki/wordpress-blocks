<?php
// This file is generated. Do not modify it manually.
return array(
	'hero-section-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/hero-section-block',
		'version' => '0.1.0',
		'title' => 'Hero Section Block',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Hero section with customizable styling.',
		'example' => array(
			
		),
		'supports' => array(
			'html' => false
		),
		'attributes' => array(
			'heading' => array(
				'type' => 'string',
				'default' => 'Build Modern Websites'
			),
			'description' => array(
				'type' => 'string',
				'default' => 'Create beautiful pages using Gutenberg blocks.'
			),
			'buttonText' => array(
				'type' => 'string',
				'default' => 'Get Started'
			),
			'backgroundColor' => array(
				'type' => 'string',
				'default' => '#f5f5f5'
			),
			'textColor' => array(
				'type' => 'string',
				'default' => '#111111'
			),
			'buttonUrl' => array(
				'type' => 'string',
				'default' => '#'
			),
			'imageUrl' => array(
				'type' => 'string',
				'default' => ''
			),
			'buttonColor' => array(
				'type' => 'string',
				'default' => '#000000'
			),
			'buttonTextColor' => array(
				'type' => 'string',
				'default' => '#ffffff'
			)
		),
		'textdomain' => 'hero-section-block',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'viewScript' => 'file:./view.js'
	)
);
