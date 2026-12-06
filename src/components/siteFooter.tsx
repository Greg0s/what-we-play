import type { MouseEvent } from "react";
import { games } from "../games";
import { useTranslation } from "../i18n/useTranslation";
import { buildPath, PLAYER_COUNT_PAGES } from "../routes";
import "../stylesheets/siteFooter.scss";

/**
 * Under the list: what the site is, in a sentence, and a link to every
 * player-count page in words (« Games for 4 players »), where the keypad only
 * says « 4 ». Rendered in the static HTML, it is the prose a crawler or an
 * answer engine can quote, and the links that tie the 33 pages together.
 */
export function SiteFooter({
  players,
  isHome,
  onPlayers,
}: {
  players: number;
  isHome: boolean;
  /** A plain click: the app routes it itself, like a key of the keypad. */
  onPlayers: (players: number, event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { t, language } = useTranslation();

  return (
    <footer className="site-footer">
      <p className="site-footer__about">{t.footer.about(games.length)}</p>
      <nav aria-labelledby="site-footer-by-players">
        <h2 id="site-footer-by-players" className="site-footer__title">
          {t.footer.byPlayers}
        </h2>
        <ul className="site-footer__links">
          {PLAYER_COUNT_PAGES.map((count) => {
            const current = !isHome && (count === 10 ? players >= 10 : players === count);
            return (
              <li key={count}>
                <a
                  href={buildPath({ language, players: count, isHome: false })}
                  aria-current={current ? "page" : undefined}
                  onClick={(event) => onPlayers(count, event)}
                >
                  {t.footer.countLink(count)}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </footer>
  );
}
