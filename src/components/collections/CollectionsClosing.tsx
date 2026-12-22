// Collections › pieces from the house's other collections, then "Made to Order".
import { COLLECTIONS_PAGE as C, CUSTOMISATION, ENQUIRY, PRODUCTS } from '@/content/marquis';
import { BaseImage, GridRow } from '../base/Base';
import EnquiryButton from '../policy/EnquiryButton';

const MORE = [PRODUCTS.angelTable, PRODUCTS.wingConsole, PRODUCTS.butterflyTable, PRODUCTS.buckleTable];

export default function CollectionsClosing() {
  return (
    <>
      <section className="c-more" string="" string-repeat="" string-id="collections-more" data-header-color="dark">
        <GridRow>
          <h2 className="title">{C.moreTitle}</h2>
          <p className="-p lead">{C.moreText}</p>
          <ul className="cards">
            {MORE.map((p) => (
              <li key={p.name}>
                <BaseImage className="photo" src={p.image} alt={p.name} />
                <h3 className="-h5">{p.name}</h3>
                <p className="-m">{p.collection} Collection</p>
              </li>
            ))}
          </ul>
        </GridRow>
      </section>
      <section className="c-made" string="" string-repeat="" string-id="collections-made" data-header-color="light">
        <GridRow>
          <div className="intro">
            <h2 className="title">{C.madeTitle}</h2>
            <p className="-p">{CUSTOMISATION}</p>
            <EnquiryButton text={ENQUIRY.open} />
          </div>
          <BaseImage className="photo" src={PRODUCTS.wingConsole.cutout!} alt={PRODUCTS.wingConsole.name} />
        </GridRow>
      </section>
    </>
  );
}
