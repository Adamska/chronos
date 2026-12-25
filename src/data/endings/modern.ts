import { type Ending, ending } from "@/data/endings/types";

export const modernEndings: Readonly<Record<string, Ending>> = {
  "revolution-napoleon": ending(
    [
      ["War, hunger and fear made many French people long for order.", "La guerre, la faim et la peur ont donné à beaucoup de Français le désir de l’ordre."],
      ["A victorious general offered it, and kept equality before the law but not political freedom.", "Un général victorieux l’a offert, en gardant l’égalité devant la loi mais pas la liberté politique."],
      ["His armies spread new laws and also the national feelings that defeated him.", "Ses armées ont répandu des lois nouvelles, mais aussi les sentiments nationaux qui l’ont vaincu."],
    ],
    [["A bankrupt monarchy and unequal taxes", "Une monarchie en faillite et des impôts inégaux"], ["Bread prices and the ideas of the Enlightenment", "Le prix du pain et les idées des Lumières"]],
    [["The Civil Code inspires laws on several continents", "Le Code civil inspire des lois sur plusieurs continents"], ["Haiti becomes the first state born of a slave revolt", "Haïti devient le premier État né d’une révolte d’esclaves"]],
  ),
  "industrial-revolution": ending(
    [
      ["Britain had coal near its ports, high wages, and colonies and merchants with money.", "La Grande-Bretagne avait du charbon près de ses ports, des salaires élevés, des colonies et des marchands fortunés."],
      ["Machines made cloth and iron cheap, but work became longer and harder to escape.", "Les machines ont rendu le tissu et le fer bon marché, mais le travail plus long et plus contraint."],
      ["Enslaved cotton pickers, factory children and colonised peoples paid much of the price.", "Les esclaves du coton, les enfants des usines et les peuples colonisés en ont payé une grande part."],
    ],
    [["Cheap coal and expensive labour", "Un charbon bon marché, une main-d’œuvre chère"], ["Cotton grown by enslaved people in America", "Un coton cultivé par des esclaves en Amérique"]],
    [["Cities, trade unions and labour laws", "Les villes, les syndicats et les lois sociales"], ["The start of a lasting rise in carbon dioxide", "Le début d’une hausse durable du dioxyde de carbone"]],
  ),
  "world-war-one": ending(
    [
      ["Alliances and rigid war plans turned one murder into a European war in five weeks.", "Les alliances et des plans de guerre rigides ont changé un meurtre en guerre européenne en cinq semaines."],
      ["Empires brought in soldiers and workers from every continent.", "Les empires ont fait venir soldats et travailleurs de tous les continents."],
      ["Four empires fell, and the peace left many peoples bitter.", "Quatre empires sont tombés, et la paix a laissé bien des peuples amers."],
    ],
    [["Two blocs of allies and an arms race", "Deux blocs d’alliés et une course aux armements"], ["Rival nationalisms in the Balkans", "Des nationalismes rivaux dans les Balkans"]],
    [["New states in Europe, mandates in the Middle East", "De nouveaux États en Europe, des mandats au Moyen-Orient"], ["The Russian Revolution and a fragile Germany", "La révolution russe et une Allemagne fragile"]],
  ),
  "world-war-two": ending(
    [
      ["Dictatorships in Germany, Italy and Japan chose conquest while others hoped to avoid war.", "Les dictatures d’Allemagne, d’Italie et du Japon ont choisi la conquête quand d’autres espéraient éviter la guerre."],
      ["Nazi Germany and its helpers murdered six million Jews and millions of other people.", "L’Allemagne nazie et ses complices ont assassiné six millions de Juifs et des millions d’autres personnes."],
      ["Soviet, American, British and Chinese resistance together wore the aggressors down.", "La résistance soviétique, américaine, britannique et chinoise a usé ensemble les agresseurs."],
    ],
    [["The Great Depression and the bitterness of 1919", "La crise de 1929 et l’amertume de 1919"], ["A racist ideology and the hunt for land and oil", "Une idéologie raciste, la quête de terres et de pétrole"]],
    [["The United Nations and the word genocide in law", "Les Nations unies, et le mot génocide dans le droit"], ["Two superpowers face each other", "Deux superpuissances face à face"]],
  ),
  decolonization: ending(
    [
      ["The war had shown that European powers could be beaten, and left them poor.", "La guerre avait montré que les puissances européennes pouvaient être battues, et les avait appauvries."],
      ["Colonised peoples organised, voted, struck and sometimes fought for their freedom.", "Les peuples colonisés se sont organisés, ont voté, fait grève et parfois pris les armes."],
      ["The new states inherited borders, debts and economies made for others.", "Les nouveaux États ont hérité de frontières, de dettes et d’économies faites pour d’autres."],
    ],
    [["Soldiers from the colonies come home expecting rights", "Les soldats des colonies rentrent en réclamant leurs droits"], ["Both superpowers oppose the old empires", "Les deux superpuissances s’opposent aux vieux empires"]],
    [["More than a hundred new members at the United Nations", "Plus de cent nouveaux membres aux Nations unies"], ["Migrations that reshape both Europe and its former colonies", "Des migrations qui transforment l’Europe et ses anciennes colonies"]],
  ),
  "space-race": ending(
    [
      ["Rockets first built to carry bombs also opened the road to space.", "Des fusées d’abord conçues pour porter des bombes ont aussi ouvert la route de l’espace."],
      ["Each side wanted to prove that its way of life was the future.", "Chaque camp voulait prouver que son mode de vie était l’avenir."],
      ["Huge public budgets and hundreds of thousands of workers did the rest.", "D’immenses budgets publics et des centaines de milliers de travailleurs ont fait le reste."],
    ],
    [["Two atomic powers unable to fight openly", "Deux puissances atomiques incapables de se battre de front"], ["German rocket engineers taken by both sides", "Des ingénieurs allemands recrutés par les deux camps"]],
    [["Satellites for weather, maps and telephone calls", "Des satellites pour la météo, les cartes et le téléphone"], ["Treaties that limit weapons in space", "Des traités qui limitent les armes dans l’espace"]],
  ),
  "cold-war": ending(
    [
      ["In Europe the two blocs faced each other without open battle.", "En Europe, les deux blocs se sont fait face sans bataille ouverte."],
      ["In Korea, Vietnam, Angola or Afghanistan the war was hot, and killed millions.", "En Corée, au Viêt Nam, en Angola ou en Afghanistan, la guerre fut chaude et a tué des millions de personnes."],
      ["It ended when people in the East stopped obeying and Moscow chose not to shoot.", "Elle a pris fin quand les peuples de l’Est ont cessé d’obéir et que Moscou a choisi de ne pas tirer."],
    ],
    [["Victors who mistrusted each other in 1945", "Des vainqueurs qui se méfiaient l’un de l’autre en 1945"], ["Nuclear weapons that forbade a direct clash", "Des armes nucléaires qui interdisaient le choc direct"]],
    [["Germany reunited, fifteen states from the Soviet Union", "L’Allemagne réunifiée, quinze États issus de l’URSS"], ["Mines, weapons and dictatorships left behind", "Des mines, des armes et des dictatures laissées derrière"]],
  ),
};
