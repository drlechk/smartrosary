import { mobileMenu } from './mobile-menu';
import { enableTheme, translated, type Locale } from './theme';

type Welcome = [headline: string, emphasis: string, description: string, open: string,
  installer: string, firmware: string, intentions: string, edit: string, home: string];
const welcome: Partial<Record<Locale, Welcome>> = {
  de: ['Ein Moment','für dein Gebet.','Smart Rosary begleitet dich beim Rosenkranzgebet – zu Hause und unterwegs.','Dashboard öffnen','Web-Installer','Firmware installieren und aktualisieren.','Gebetsanliegen','Anliegen schreiben und übertragen.','Startseite'],
  en: ['A moment','for prayer.','Smart Rosary accompanies you as you pray the Rosary at home or on the go.','Open dashboard','Web installer','Install and update firmware.','Prayer intentions','Write and transfer your intentions.','Home'],
  pl: ['Chwila','na modlitwę.','Smart Rosary towarzyszy Ci w modlitwie różańcowej w domu i w podróży.','Otwórz panel','Instalator','Zainstaluj lub zaktualizuj oprogramowanie.','Intencje modlitewne','Zapisz i prześlij swoje intencje.','Strona główna'],
  fr: ['Un moment','pour prier.','Smart Rosary vous accompagne dans la prière du rosaire, chez vous et en déplacement.','Tableau de bord','Installation web','Installer et mettre à jour le micrologiciel.','Intentions de prière','Rédiger et transférer vos intentions.','Accueil'],
  es: ['Un momento','para rezar.','Smart Rosary te acompaña al rezar el rosario, en casa y fuera de ella.','Abrir el panel','Instalador web','Instala y actualiza el firmware.','Intenciones de oración','Escribe y transfiere tus intenciones.','Inicio'],
  pt: ['Um momento','para rezar.','O Smart Rosary acompanha você na oração do rosário, em casa e em viagem.','Abrir painel','Instalador web','Instale e atualize o firmware.','Intenções de oração','Escreva e transfira as suas intenções.','Início']
};

const historyLabels: Partial<Record<Locale, [string,string]>> = {
  en: ['History Editor','Review and edit your prayer history'],
  de: ['Verlaufseditor','Gebetsverlauf ansehen und bearbeiten'],
  pl: ['Edytor historii','Przeglądaj i edytuj historię modlitwy'],
  fr: ['Éditeur d’historique','Consulter et modifier votre historique de prière'],
  es: ['Editor del historial','Consulta y edita tu historial de oración'],
  pt: ['Editor de histórico','Consulte e edite o seu histórico de oração']
};

addEventListener('DOMContentLoaded', () => {
  enableTheme();
  const nav = document.querySelector<HTMLElement>('.sr-nav');
  const tools = document.querySelector<HTMLElement>('.sr-tools');
  if (nav && tools) {
    mobileMenu(nav,tools);
    const small = matchMedia('(max-width:1120px)');
    const place = () => { if (small.matches) tools.after(nav); else tools.before(nav); };
    small.addEventListener('change',place);
    place();
  }
  const links = document.querySelectorAll<HTMLAnchorElement>('[data-destination]');
  for (const link of links) {
    const target = document.getElementById(link.dataset.destination ?? '');
    if (!(target instanceof HTMLAnchorElement)) continue;
    link.href = target.href;
    link.addEventListener('click', event => { event.preventDefault(); target.click(); });
  }
  translated(lang => {
    document.querySelectorAll<HTMLElement>('[data-history]').forEach(node => {
      node.textContent = (historyLabels[lang] ?? historyLabels.en!)[Number(node.dataset.history)] ?? '';
    });
    const labels = welcome[lang] ?? welcome.en!;
    document.querySelectorAll<HTMLElement>('[data-welcome]').forEach(node => {
      node.textContent = labels[Number(node.dataset.welcome)] ?? '';
    });
    for (const link of links) {
      const target = document.getElementById(link.dataset.destination ?? '');
      if (target instanceof HTMLAnchorElement) link.href = target.href;
    }
  });
});
