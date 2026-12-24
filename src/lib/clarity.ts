/**
 * Microsoft Clarity (ücretsiz ziyaretçi oturum kaydı ve ısı haritası).
 * Proje kimliği clarity.microsoft.com → Settings → Setup sayfasındadır.
 * Kimliği boş bırakırsanız sayfaya hiçbir Clarity kodu eklenmez.
 */
export const CLARITY = {
  projectId: "zy2v0c02v4",
};

const PROJECT_ID_PATTERN = /^[a-z0-9]{6,20}$/;

/** Kök rotanın head() fonksiyonuna eklenecek Clarity kodu (Microsoft'un verdiği kodun aynısı). */
export function clarityHeadScripts(config: { projectId: string } = CLARITY) {
  const id = config.projectId.trim();
  if (!PROJECT_ID_PATTERN.test(id)) return [];
  return [
    {
      children: [
        "(function(c,l,a,r,i,t,y){",
        "c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};",
        't=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;',
        "y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);",
        `})(window, document, "clarity", "script", "${id}");`,
      ].join("\n"),
    },
  ];
}
