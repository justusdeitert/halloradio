// import Link from 'next/link';

import '../styles.scss'

export default function Index() {
    return (
        <div className={'background'}>
            <div className={'hallo-radio'} />
            <iframe id="embed_player" frameBorder="0" width="280" height="216" src="https://streamhalloradio.airtime.pro/embed/player?stream=auto&skin=1" />
        </div>
    );
}
