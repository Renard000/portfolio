import { PureComponent } from 'react';
import { Helmet } from 'react-helmet-async';
import { SITE_NAME, canonicalUrl } from '../../../domain/content/seoContent.js';
import withLocale from '../../context/withLocale.jsx';

/** Titre et description de la page ; le rendu le plus profond a priorité. */
class PageMeta extends PureComponent {
  render() {
    const { title, type, noindex, path, lang, t } = this.props;
    const description = this.props.description && t(this.props.description);
    const fullTitle = `${t(title)} — ${SITE_NAME}`;
    // Une seule adresse par page, même si le site répond aussi sur d'autres domaines
    const url = path && !noindex ? canonicalUrl(path) : null;
    return (
      <Helmet>
        <html lang={lang} />
        <title>{fullTitle}</title>
        {description ? <meta name="description" content={description} /> : null}
        <meta property="og:title" content={fullTitle} />
        {description ? <meta property="og:description" content={description} /> : null}
        <meta property="og:type" content={type} />
        {url ? <link rel="canonical" href={url} /> : null}
        {url ? <meta property="og:url" content={url} /> : null}
        {noindex ? <meta name="robots" content="noindex" /> : null}
      </Helmet>
    );
  }
}
PageMeta.defaultProps = { type: 'website' };

export default withLocale(PageMeta);
