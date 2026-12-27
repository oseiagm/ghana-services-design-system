<?php
/**
 * Four small blocks that WordPress does not have. All of them are drawn on the server, so they need no script on the website.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'init', function () {
	list( $src, $version ) = ghana_services_asset( 'editor.js' );
	wp_register_script( 'ghana-services-editor', $src, array( 'wp-blocks', 'wp-element', 'wp-block-editor', 'wp-components', 'wp-server-side-render', 'wp-i18n' ), $version, true );
	wp_set_script_translations( 'ghana-services-editor', 'ghana-services' );

	$blocks = array(
		'official-banner' => array(),
		'breadcrumbs'     => array(),
		'mode-button'     => array(),
		'file-download'   => array(
			'id'    => array( 'type' => 'number', 'default' => 0 ),
			'title' => array( 'type' => 'string', 'default' => '' ),
		),
	);
	foreach ( $blocks as $name => $attributes ) {
		register_block_type( "ghana-services/$name", array(
			'api_version'           => 3,
			'attributes'            => $attributes,
			'editor_script_handles' => array( 'ghana-services-editor' ),
			'render_callback'       => 'ghana_services_' . str_replace( '-', '_', $name ),
			'supports'              => array( 'html' => false, 'multiple' => 'file-download' === $name ),
			'uses_context'          => array( 'postId' ),
		) );
	}
} );

/** True while the editor asks for a preview. */
function ghana_services_is_preview() {
	return defined( 'REST_REQUEST' ) && REST_REQUEST;
}

function ghana_services_hint( $text ) {
	return ghana_services_is_preview() ? '<p class="gs-hint">' . esc_html( $text ) . '</p>' : '';
}

/** Shows only on an address that ends in .gov.gh, because no other website may call itself official. */
function ghana_services_official_banner() {
	$host = strtolower( (string) wp_parse_url( home_url(), PHP_URL_HOST ) );
	if ( '.gov.gh' !== substr( $host, -7 ) ) {
		return ghana_services_hint( __( 'The official website banner shows here once this website is on a .gov.gh address.', 'ghana-services' ) );
	}
	return sprintf(
		'<section class="gs-official-banner" aria-label="%1$s"><details><summary><svg class="gs-official-banner__flag" viewBox="0 0 90 60" width="30" height="20" aria-hidden="true"><path fill="#ce1126" d="M0 0h90v20H0z"/><path fill="#fcd116" d="M0 20h90v20H0z"/><path fill="#006b3f" d="M0 40h90v20H0z"/><path d="m45 20 2.48 7.64h8.03l-6.49 4.72L51.5 40 45 35.28 38.5 40l2.48-7.64-6.49-4.72h8.03z"/></svg><span>%2$s <span class="gs-official-banner__action">%3$s<svg class="gs-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></span></span></summary><div class="gs-official-banner__help"><p><strong>%4$s</strong>%5$s</p><p><strong>%6$s</strong>%7$s</p></div></details></section>',
		esc_attr__( 'Official website', 'ghana-services' ),
		esc_html__( 'An official website of the Government of Ghana', 'ghana-services' ),
		esc_html__( 'How to check', 'ghana-services' ),
		esc_html__( 'Look at the address', 'ghana-services' ),
		esc_html__( "This website's address ends in .gov.gh. Be careful if it ends in anything else.", 'ghana-services' ),
		esc_html__( 'Look for https', 'ghana-services' ),
		esc_html__( 'It means your connection is private. It does not prove who runs the website, so check the address too.', 'ghana-services' )
	);
}

/** Home, then the pages above this one. */
function ghana_services_breadcrumbs() {
	$links = array( array( home_url( '/' ), __( 'Home', 'ghana-services' ) ) );
	$here  = '';
	$news  = (int) get_option( 'page_for_posts' );
	if ( is_front_page() ) {
		return '';
	}
	if ( is_page() ) {
		$here = get_the_title();
		foreach ( array_reverse( get_post_ancestors( get_the_ID() ) ) as $id ) {
			$links[] = array( get_permalink( $id ), get_the_title( $id ) );
		}
	} elseif ( is_singular() ) {
		$here = get_the_title();
		if ( $news && is_singular( 'post' ) ) {
			$links[] = array( get_permalink( $news ), get_the_title( $news ) );
		}
	} elseif ( is_home() ) {
		$here = $news ? get_the_title( $news ) : __( 'News', 'ghana-services' );
	} elseif ( is_search() ) {
		$here = __( 'Search', 'ghana-services' );
	} elseif ( is_archive() ) {
		$here = wp_strip_all_tags( get_the_archive_title() );
	} elseif ( is_404() ) {
		$here = __( 'Page not found', 'ghana-services' );
	} elseif ( ghana_services_is_preview() ) {
		$here = __( 'This page', 'ghana-services' );
	}
	$items = '';
	foreach ( $links as $link ) {
		$items .= sprintf( '<li><a href="%s">%s</a></li>', esc_url( $link[0] ), esc_html( wp_strip_all_tags( $link[1] ) ) );
	}
	if ( $here ) {
		$items .= sprintf( '<li><span aria-current="page">%s</span></li>', esc_html( wp_strip_all_tags( $here ) ) );
	}
	return sprintf( '<nav class="gs-breadcrumbs" aria-label="%s"><ol>%s</ol></nav>', esc_attr__( 'Breadcrumbs', 'ghana-services' ), $items );
}

/** Appears only when its script has loaded. */
function ghana_services_mode_button() {
	return sprintf(
		'<button type="button" class="gs-mode" data-mode-button data-dark="%1$s" data-light="%2$s"%3$s>%1$s</button>',
		esc_attr__( 'Switch to dark mode', 'ghana-services' ),
		esc_attr__( 'Switch to light mode', 'ghana-services' ),
		ghana_services_is_preview() ? '' : ' hidden'
	);
}

/** A file from the media library, with its type and size, because people pay for data. */
function ghana_services_file_download( $attributes ) {
	$id   = (int) $attributes['id'];
	$url  = $id ? wp_get_attachment_url( $id ) : false;
	$path = $id ? get_attached_file( $id ) : false;
	if ( ! $url ) {
		return ghana_services_hint( __( 'Choose a file in the panel at the side.', 'ghana-services' ) );
	}
	$about = array( strtoupper( pathinfo( (string) wp_parse_url( $url, PHP_URL_PATH ), PATHINFO_EXTENSION ) ) );
	if ( $path && file_exists( $path ) ) {
		$about[] = size_format( filesize( $path ) );
	}
	$title = '' !== $attributes['title'] ? $attributes['title'] : get_the_title( $id );
	return sprintf(
		'<div class="gs-download"><svg class="gs-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v12M6 10l6 6 6-6M4 20h16"></path></svg><p><a href="%s" download>%s</a><span>%s</span></p></div>',
		esc_url( $url ),
		esc_html( $title ),
		esc_html( implode( ', ', array_filter( $about ) ) )
	);
}
