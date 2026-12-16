import Link from 'next/link';
import { Arrow } from '@/components/Brand';
import GuideDirectory from '@/components/GuideDirectory';
import { Main } from '@/components/SiteLayout';
import { groups } from '@/lib/guide';
import { guideMetadata } from '@/lib/guide/seo';
import styles from './guide.module.css';

const title = 'Гид покупателя «Южного бриза»';
const description = 'Документы, строительство и планировки жилого комплекса «Южный бриз» в Курпатах. Как выбрать корпус и квартиру на склоне у моря.';

export const metadata = guideMetadata('/guide', title, description);

export default function Guide() {
    return (
        <Main className="wrap">
            <div className={styles.intro}>
                <Link className="text-link" href="/">Главная <Arrow diagonal /></Link>
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
            <GuideDirectory groups={groups} />
        </Main>
    );
}
