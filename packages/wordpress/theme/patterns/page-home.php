<?php
/**
 * Title: Home page
 * Slug: ghana-services/page-home
 * Description: What people can do here, the latest news and how to reach you.
 * Categories: ghana-services-pages
 * Block Types: core/post-content
 * Post Types: page
 */
?>
<!-- wp:group {"className":"is-style-gs-green","align":"full","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull is-style-gs-green"><!-- wp:heading {"level":1} -->
<h1 class="wp-block-heading">Say what your office does for people</h1>
<!-- /wp:heading -->

<!-- wp:paragraph {"fontSize":"large"} -->
<p class="has-large-font-size">One sentence on who you help and how.</p>
<!-- /wp:paragraph -->

<!-- wp:buttons -->
<div class="wp-block-buttons"><!-- wp:button -->
<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="#">Start the main task</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons --></div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull"><!-- wp:heading -->
<h2 class="wp-block-heading">What do you need to do?</h2>
<!-- /wp:heading -->

<!-- wp:group {"align":"wide","layout":{"type":"grid","columnCount":3,"minimumColumnWidth":"16rem"}} -->
<div class="wp-block-group alignwide"><!-- wp:group {"className":"is-style-gs-tile","layout":{"type":"default"}} -->
<div class="wp-block-group is-style-gs-tile"><!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading"><a href="#">Apply for a permit</a></h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Start or continue an application.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"is-style-gs-tile","layout":{"type":"default"}} -->
<div class="wp-block-group is-style-gs-tile"><!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading"><a href="#">Check an application</a></h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>See how far it has got.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"is-style-gs-tile","layout":{"type":"default"}} -->
<div class="wp-block-group is-style-gs-tile"><!-- wp:heading {"level":3} -->
<h3 class="wp-block-heading"><a href="#">Pay a fee</a></h3>
<!-- /wp:heading -->

<!-- wp:paragraph -->
<p>Pay online or at the office.</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->

<!-- wp:group {"className":"is-style-gs-soft","align":"full","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull is-style-gs-soft"><!-- wp:heading -->
<h2 class="wp-block-heading">Latest news</h2>
<!-- /wp:heading -->

<!-- wp:query {"query":{"perPage":3,"pages":0,"offset":0,"postType":"post","order":"desc","orderBy":"date","author":"","search":"","exclude":[],"sticky":"","inherit":false}} -->
<div class="wp-block-query"><!-- wp:post-template {"className":"gs-news"} -->
<!-- wp:post-title {"level":3,"isLink":true} /-->

<!-- wp:post-date {"format":"j F Y"} /-->

<!-- wp:post-excerpt {"excerptLength":30} /-->
<!-- /wp:post-template -->

<!-- wp:query-no-results -->
<!-- wp:paragraph -->
<p>There is nothing here yet.</p>
<!-- /wp:paragraph -->
<!-- /wp:query-no-results --></div>
<!-- /wp:query --></div>
<!-- /wp:group -->

<!-- wp:group {"align":"full","layout":{"type":"constrained"}} -->
<div class="wp-block-group alignfull"><!-- wp:heading -->
<h2 class="wp-block-heading">Get help</h2>
<!-- /wp:heading -->

<!-- wp:group {"className":"is-style-gs-box","layout":{"type":"default"}} -->
<div class="wp-block-group is-style-gs-box"><!-- wp:paragraph -->
<p><strong>Phone:</strong> your phone number</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p><strong>Email:</strong> your email address</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p><strong>Office:</strong> street, town and digital address</p>
<!-- /wp:paragraph -->

<!-- wp:paragraph -->
<p><strong>Open:</strong> days and hours</p>
<!-- /wp:paragraph --></div>
<!-- /wp:group --></div>
<!-- /wp:group -->
