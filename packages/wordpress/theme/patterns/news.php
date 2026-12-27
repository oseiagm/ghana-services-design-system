<?php
/**
 * Title: Latest news
 * Slug: ghana-services/news
 * Description: The three newest stories. It updates by itself.
 * Categories: ghana-services
 * Keywords: posts, press, articles
 */
?>
<!-- wp:heading -->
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
<!-- /wp:query -->
