<?php
/**
 * Ghana Services: a block theme built on the Ghana Services Design System.
 */

defined( 'ABSPATH' ) || exit;

require get_theme_file_path( 'inc/blocks.php' );
if ( is_admin() ) {
	require get_theme_file_path( 'inc/setup.php' );
}

/** Address and version of a file in the theme. The version changes with the file, so browsers never keep an old copy. */
function ghana_services_asset( $file ) {
	return array( get_theme_file_uri( "assets/$file" ), (string) filemtime( get_theme_file_path( "assets/$file" ) ) );
}

add_action( 'after_setup_theme', function () {
	load_theme_textdomain( 'ghana-services', get_theme_file_path( 'languages' ) );
	remove_theme_support( 'core-block-patterns' );
	add_theme_support( 'responsive-embeds' );
} );

// The styles go to the website and to the page inside the editor. The editor always shows light mode.
add_action( 'enqueue_block_assets', function () {
	// Skip the admin screen around the page, so its own look does not change.
	if ( is_admin() && wp_should_load_block_editor_scripts_and_styles() ) {
		return;
	}
	list( $src, $version ) = ghana_services_asset( is_admin() ? 'gs.editor.css' : 'gs.min.css' );
	wp_enqueue_style( 'ghana-services-core', $src, array(), $version );
	list( $src, $version ) = ghana_services_asset( 'theme.css' );
	wp_enqueue_style( 'ghana-services', $src, array( 'ghana-services-core' ), $version );
} );

add_action( 'wp_enqueue_scripts', function () {
	list( $src, $version ) = ghana_services_asset( 'mode.js' );
	wp_enqueue_script_module( 'ghana-services-core', get_theme_file_uri( 'assets/gs.min.js' ), array(), ghana_services_asset( 'gs.min.js' )[1] );
	wp_enqueue_script( 'ghana-services-mode', $src, array(), $version, array( 'strategy' => 'defer' ) );
} );

// Sets the chosen mode before anything is drawn, so the page does not flash.
add_action( 'wp_head', function () {
	wp_print_inline_script_tag( "try{var t=localStorage.getItem('gs-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}" );
	printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( get_theme_file_uri( 'assets/okoh.woff2' ) ) );
}, 1 );

// Phones already have emoji. This saves people a script.
add_action( 'init', function () {
	remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
	remove_action( 'wp_print_styles', 'print_emoji_styles' );
} );

add_action( 'init', function () {
	$styles = array(
		'core/group' => array(
			'gs-notice'         => __( 'Notice', 'ghana-services' ),
			'gs-notice-success' => __( 'Notice: it worked', 'ghana-services' ),
			'gs-notice-warning' => __( 'Notice: be careful', 'ghana-services' ),
			'gs-notice-danger'  => __( 'Notice: urgent', 'ghana-services' ),
			'gs-callout'        => __( 'Callout', 'ghana-services' ),
			'gs-box'            => __( 'Box', 'ghana-services' ),
			'gs-card'           => __( 'Card', 'ghana-services' ),
			'gs-tile'           => __( 'Tile', 'ghana-services' ),
			'gs-figure'         => __( 'Key figure', 'ghana-services' ),
			'gs-green'          => __( 'Green section', 'ghana-services' ),
			'gs-soft'           => __( 'Soft section', 'ghana-services' ),
			'gs-gold'           => __( 'Gold section', 'ghana-services' ),
		),
		'core/list'  => array(
			'gs-steps' => __( 'Steps', 'ghana-services' ),
			'gs-plain' => __( 'No bullets', 'ghana-services' ),
		),
	);
	foreach ( $styles as $block => $list ) {
		foreach ( $list as $name => $label ) {
			register_block_style( $block, compact( 'name', 'label' ) );
		}
	}
	register_block_pattern_category( 'ghana-services', array( 'label' => __( 'Design system: parts', 'ghana-services' ) ) );
	register_block_pattern_category( 'ghana-services-pages', array( 'label' => __( 'Design system: whole pages', 'ghana-services' ) ) );
} );

// WordPress puts the list of pages straight inside another list, which is not valid HTML. Screen readers then count wrongly.
add_filter( 'render_block_core/navigation', function ( $html ) {
	return preg_replace( '#<ul([^>]*)\sclass="wp-block-navigation__container([^"]*)"[^>]*>(\s*<ul[^>]*wp-block-page-list.*</ul>\s*)</ul>#s', '<div class="wp-block-navigation__container$2">$3</div>', $html );
} );
