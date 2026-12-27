<?php
/**
 * Appearance, Set up website: adds starter pages, and checks the website before people see it.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'admin_menu', function () {
	add_theme_page( __( 'Set up website', 'ghana-services' ), __( 'Set up website', 'ghana-services' ), 'edit_theme_options', 'ghana-services-setup', 'ghana_services_setup_page' );
} );

/** Address, title, pattern and template of each starter page. */
function ghana_services_starter_pages() {
	return array(
		'home'          => array( __( 'Home', 'ghana-services' ), 'page-home', 'page-sections' ),
		'services'      => array( __( 'Services', 'ghana-services' ), 'tiles', '' ),
		'documents'     => array( __( 'Documents', 'ghana-services' ), 'page-documents', '' ),
		'contact'       => array( __( 'Contact', 'ghana-services' ), 'page-contact', '' ),
		'privacy'       => array( __( 'Privacy', 'ghana-services' ), 'page-privacy', '' ),
		'accessibility' => array( __( 'Accessibility', 'ghana-services' ), 'page-accessibility', '' ),
	);
}

// Adds pages as drafts, so nobody sees sample text. Leaves out any page whose address is taken.
add_action( 'admin_post_ghana_services_pages', function () {
	check_admin_referer( 'ghana_services_pages' );
	if ( ! current_user_can( 'edit_theme_options' ) || ! current_user_can( 'edit_pages' ) ) {
		wp_die( esc_html__( 'You are not allowed to add pages.', 'ghana-services' ), 403 );
	}
	$added = 0;
	foreach ( ghana_services_starter_pages() as $slug => list( $title, $pattern, $template ) ) {
		$pattern = WP_Block_Patterns_Registry::get_instance()->get_registered( "ghana-services/$pattern" );
		if ( ! $pattern || get_page_by_path( $slug ) ) {
			continue;
		}
		$id = wp_insert_post( array(
			'post_type'     => 'page',
			'post_status'   => 'draft',
			'post_title'    => $title,
			'post_name'     => $slug,
			'post_content'  => wp_slash( $pattern['content'] ),
			'page_template' => $template,
		) );
		$added += $id ? 1 : 0;
	}
	wp_safe_redirect( admin_url( "themes.php?page=ghana-services-setup&added=$added" ) );
	exit;
} );

/** Every sentence of sample text in the theme's patterns, so the check can find any that people forgot to replace. */
function ghana_services_sample_text() {
	$found = array();
	foreach ( WP_Block_Patterns_Registry::get_instance()->get_all_registered() as $pattern ) {
		if ( 0 === strpos( $pattern['name'], 'ghana-services/' ) && preg_match_all( '#<(p|h[1-6]|li|summary)[^>]*>(.+?)</\1>#s', $pattern['content'], $matches ) ) {
			foreach ( $matches[2] as $text ) {
				$text = trim( wp_strip_all_tags( $text ) );
				// Only text that tells the writer what to do. Real pages may keep the rest.
				if ( preg_match( '/^(Say|Give|List|Name of|Then say|One (line|or two lines|sentence)|Write the question|Answer in|Another|What the (first|second|third)|First step|Second step|Last step|Full name|Job title|Use this for|Source: say)\b/', $text ) || preg_match( '/: (your|street|building|day, date|days and hours|a place)\b/', $text ) ) {
					$found[ $text ] = true;
				}
			}
		}
	}
	return array_keys( $found );
}

/** Each check gives: passed, the message, the pages to look at, and where to fix it. */
function ghana_services_checks() {
	$pages  = get_posts( array( 'post_type' => array( 'page', 'post' ), 'post_status' => 'publish', 'numberposts' => 500 ) );
	$sample = ghana_services_sample_text();
	$bad    = array( 'sample' => array(), 'links' => array(), 'alt' => array() );
	foreach ( $pages as $page ) {
		$text = preg_replace( '/\s+/', ' ', wp_strip_all_tags( str_replace( '<', ' <', $page->post_content ) ) );
		foreach ( $sample as $line ) {
			if ( false !== strpos( $text, preg_replace( '/\s+/', ' ', $line ) ) ) {
				$bad['sample'][] = $page;
				break;
			}
		}
		if ( preg_match( '/<a\b[^>]*href=(""|"#")/', $page->post_content ) ) {
			$bad['links'][] = $page;
		}
		if ( preg_match( '/<img\b(?![^>]*\balt="[^"]+")[^>]*>/', $page->post_content ) ) {
			$bad['alt'][] = $page;
		}
	}
	$published = function ( $words ) use ( $pages ) {
		foreach ( $pages as $page ) {
			if ( 'page' === $page->post_type && preg_match( "/$words/i", $page->post_name . ' ' . $page->post_title ) ) {
				return true;
			}
		}
		return false;
	};
	return array(
		array( ! $bad['sample'], __( 'No sample text is left', 'ghana-services' ), __( 'Some pages still have sample text', 'ghana-services' ), $bad['sample'], '' ),
		array( ! $bad['links'], __( 'Every link goes somewhere', 'ghana-services' ), __( 'Some pages have links that go nowhere', 'ghana-services' ), $bad['links'], '' ),
		array( ! $bad['alt'], __( 'Every picture has a description', 'ghana-services' ), __( 'Some pictures have no description. If one is only decoration, you can leave it.', 'ghana-services' ), $bad['alt'], '' ),
		array( 'page' === get_option( 'show_on_front' ) && 'publish' === get_post_status( (int) get_option( 'page_on_front' ) ), __( 'The home page is a page you wrote', 'ghana-services' ), __( 'Choose a home page', 'ghana-services' ), array(), 'options-reading.php' ),
		array( (bool) get_theme_mod( 'custom_logo' ), __( 'There is a logo', 'ghana-services' ), __( 'Add your approved logo to the header', 'ghana-services' ), array(), 'site-editor.php' ),
		array( $published( 'contact' ), __( 'There is a contact page', 'ghana-services' ), __( 'Publish a contact page', 'ghana-services' ), array(), 'edit.php?post_type=page' ),
		array( $published( 'privacy' ), __( 'There is a privacy page', 'ghana-services' ), __( 'Publish a privacy page', 'ghana-services' ), array(), 'edit.php?post_type=page' ),
		array( $published( 'accessibility' ), __( 'There is an accessibility page', 'ghana-services' ), __( 'Publish an accessibility page', 'ghana-services' ), array(), 'edit.php?post_type=page' ),
		array( 'https' === wp_parse_url( home_url(), PHP_URL_SCHEME ), __( 'The address starts with https', 'ghana-services' ), __( 'Ask your web host to turn on https', 'ghana-services' ), array(), 'options-general.php' ),
		array( (bool) get_option( 'permalink_structure' ), __( 'Page addresses use words', 'ghana-services' ), __( 'Choose "Post name", so page addresses use words', 'ghana-services' ), array(), 'options-permalink.php' ),
		array( (bool) get_option( 'blog_public' ), __( 'Search engines can find the website', 'ghana-services' ), __( 'Search engines are told to stay away. Change this when you go live.', 'ghana-services' ), array(), 'options-reading.php' ),
	);
}

function ghana_services_setup_page() {
	$checks = ghana_services_checks();
	$to_fix = count( array_filter( $checks, function ( $check ) { return ! $check[0]; } ) );
	?>
	<div class="wrap" style="max-width:48rem">
		<h1><?php esc_html_e( 'Set up website', 'ghana-services' ); ?></h1>
		<?php
		if ( isset( $_GET['added'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			$added = absint( $_GET['added'] ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			/* translators: %d: how many pages were added. */
			$message = $added ? sprintf( _n( 'Added %d page as a draft.', 'Added %d pages as drafts.', $added, 'ghana-services' ), $added ) : __( 'You already have all the starter pages.', 'ghana-services' );
			printf( '<div class="notice notice-success"><p>%s</p></div>', esc_html( $message ) );
		}
		?>
		<h2><?php esc_html_e( 'Starter pages', 'ghana-services' ); ?></h2>
		<p><?php esc_html_e( 'Adds these pages with sample text for you to replace. They stay as drafts until you publish them. Pages you already have do not change.', 'ghana-services' ); ?></p>
		<p><?php echo esc_html( implode( ', ', wp_list_pluck( ghana_services_starter_pages(), 0 ) ) ); ?></p>
		<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
			<input type="hidden" name="action" value="ghana_services_pages">
			<?php wp_nonce_field( 'ghana_services_pages' ); ?>
			<button class="button button-primary"><?php esc_html_e( 'Add the starter pages', 'ghana-services' ); ?></button>
		</form>
		<h2 style="margin-top:2rem"><?php esc_html_e( 'Check before you go live', 'ghana-services' ); ?></h2>
		<p>
			<?php
			/* translators: %d: how many things need fixing. */
			echo esc_html( $to_fix ? sprintf( _n( '%d thing to fix.', '%d things to fix.', $to_fix, 'ghana-services' ), $to_fix ) : __( 'Nothing to fix here.', 'ghana-services' ) );
			echo ' ' . esc_html__( 'These checks find common mistakes in what you have published. They cannot tell you if the website is easy to use, so try it with real people too.', 'ghana-services' );
			?>
		</p>
		<ul>
		<?php
		foreach ( $checks as list( $ok, $good, $fix, $where, $screen ) ) {
			printf( '<li class="gs-check--%s" style="padding:.75rem 0;margin:0;border-bottom:1px solid #c3c4c7"><strong>%s</strong> %s', $ok ? 'ok' : 'fix', $ok ? esc_html__( 'Done:', 'ghana-services' ) : esc_html__( 'To fix:', 'ghana-services' ), esc_html( $ok ? $good : $fix ) );
			if ( ! $ok && $screen ) {
				printf( ' <a href="%s">%s<span class="screen-reader-text">: %s</span></a>', esc_url( admin_url( $screen ) ), esc_html__( 'Open', 'ghana-services' ), esc_html( $fix ) );
			}
			if ( $where ) {
				echo '<ul style="margin:.5rem 0 0 1rem;list-style:disc">';
				foreach ( array_slice( $where, 0, 10 ) as $page ) {
					printf( '<li><a href="%s">%s</a></li>', esc_url( (string) get_edit_post_link( $page ) ), esc_html( get_the_title( $page ) ) );
				}
				echo '</ul>';
			}
			echo '</li>';
		}
		?>
		</ul>
	</div>
	<?php
}
