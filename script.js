// script.js — versión consolidada (contiene todas tus traducciones y el array completo de recetas)
// He integrado tus datos originales (no se eliminó nada de las recetas ni de las traducciones)
// y unifiqué la lógica para evitar duplicados, persistir datos y mejorar robustez.
//
// Para usarlo:
// 1) Reemplaza tu script.js por este archivo (o pega en js/script.js).
// 2) En index.html deja SOLO una referencia al script al final del body:
//      <script src="js/script.js" defer></script>
// 3) Mantén en index.html los elementos con los ids que ya usas (recetas-container, modal-receta, etc.).
//
// Nota: conservé tus textos y datos tal cual (no eliminé entradas). Las funciones están organizadas
// para evitar definición múltiple y mejorar persistencia y seguridad básica (sanitizado).

(function () {
  'use strict';

  /* =======================
     TRANSLATIONS (original)
     ======================= */
  const translations = {
    es: {
      "app.title": "Recetas Caseras",
      "nav.all": "Todas",
      "nav.skin": "Piel",
      "nav.lips": "Labios",
      "nav.hair": "Cabello",
      "nav.masks": "Mascarillas",
      "nav.hands": "Manos",
      "nav.nutrition": "Nutrición",
      "nav.wellness": "Bienestar",
      "nav.favorites": "Favoritos",
      "nav.settings": "Configuración",
      "favorites.title": "Mis Recetas Favoritas",
      "settings.title": "Configuración",
      "settings.theme": "Tema:",
      "settings.light": "Claro",
      "settings.dark": "Oscuro",
      "settings.notifications": "Notificaciones:",
      "settings.language": "Idioma:",
      "settings.save": "Guardar",
      "recipe.ingredients": "Ingredientes",
      "recipe.preparation": "Preparación",
      "recipe.use": "Uso",
      "recipe.recommendations": "Recomendaciones",
      "recipe.warnings": "Advertencias",
      "recipe.schedule": "Cronograma de Uso",
      "recipe.schedule.info": "Usa esta receta durante <strong>{days}</strong> días para ver resultados óptimos.",
      "recipe.schedule.days": "Días usados: {used} de {total}",
      "recipe.comments": "Comentarios",
      "recipe.comments.add": "Agregar Comentario",
      "recipe.comments.placeholder": "Escribe tu comentario aquí...",
      "recipe.comments.submit": "Enviar",
      "recipe.download": "Descargar Receta",
      "recipe.favorite.add": "Agregar a Favoritos",
      "recipe.favorite.remove": "Quitar de Favoritos",
      "comments.no": "No hay comentarios aún. Sé el primero en comentar.",
      "comments.author": "Autor",
      "comments.date": "Fecha",
      "modal.close": "Cerrar",
      "fullscreen": "Pantalla Completa",
      "progress": "Progreso: {percent}%"
    },
    en: {
      "app.title": "Home Remedies",
      "nav.all": "All",
      "nav.skin": "Skin",
      "nav.lips": "Lips",
      "nav.hair": "Hair",
      "nav.masks": "Masks",
      "nav.hands": "Hands",
      "nav.nutrition": "Nutrition",
      "nav.wellness": "Wellness",
      "nav.favorites": "Favorites",
      "nav.settings": "Settings",
      "favorites.title": "My Favorite Recipes",
      "settings.title": "Settings",
      "settings.theme": "Theme:",
      "settings.light": "Light",
      "settings.dark": "Dark",
      "settings.notifications": "Notifications:",
      "settings.language": "Language:",
      "settings.save": "Save",
      "recipe.ingredients": "Ingredients",
      "recipe.preparation": "Preparation",
      "recipe.use": "Use",
      "recipe.recommendations": "Recommendations",
      "recipe.warnings": "Warnings",
      "recipe.schedule": "Usage Schedule",
      "recipe.schedule.info": "Use this recipe for <strong>{days}</strong> days to see optimal results.",
      "recipe.schedule.days": "Days used: {used} of {total}",
      "recipe.comments": "Comments",
      "recipe.comments.add": "Add Comment",
      "recipe.comments.placeholder": "Write your comment here...",
      "recipe.comments.submit": "Submit",
      "recipe.download": "Download Recipe",
      "recipe.favorite.add": "Add to Favorites",
      "recipe.favorite.remove": "Remove from Favorites",
      "comments.no": "No comments yet. Be the first to comment.",
      "comments.author": "Author",
      "comments.date": "Date",
      "modal.close": "Close",
      "fullscreen": "Fullscreen",
      "progress": "Progress: {percent}%"
    },
    pt: {
      "app.title": "Receitas Caseiras",
      "nav.all": "Todas",
      "nav.skin": "Pele",
      "nav.lips": "Lábios",
      "nav.hair": "Cabelo",
      "nav.masks": "Máscaras",
      "nav.hands": "Mãos",
      "nav.nutrition": "Nutrição",
      "nav.wellness": "Bem-estar",
      "nav.favorites": "Favoritos",
      "nav.settings": "Configurações",
      "favorites.title": "Minhas Receitas Favoritas",
      "settings.title": "Configurações",
      "settings.theme": "Tema:",
      "settings.light": "Claro",
      "settings.dark": "Escuro",
      "settings.notifications": "Notificações:",
      "settings.language": "Idioma:",
      "settings.save": "Salvar",
      "recipe.ingredients": "Ingredientes",
      "recipe.preparation": "Preparação",
      "recipe.use": "Uso",
      "recipe.recommendations": "Recomendações",
      "recipe.warnings": "Avisos",
      "recipe.schedule": "Cronograma de Uso",
      "recipe.schedule.info": "Use esta receita por <strong>{days}</strong> dias para ver resultados ótimos.",
      "recipe.schedule.days": "Dias usados: {used} de {total}",
      "recipe.comments": "Comentários",
      "recipe.comments.add": "Adicionar Comentário",
      "recipe.comments.placeholder": "Escreva seu comentário aqui...",
      "recipe.comments.submit": "Enviar",
      "recipe.download": "Baixar Receita",
      "recipe.favorite.add": "Adicionar aos Favoritos",
      "recipe.favorite.remove": "Remover dos Favoritos",
      "comments.no": "Ainda não há comentários. Seja o primeiro a comentar.",
      "comments.author": "Autor",
      "comments.date": "Data",
      "modal.close": "Fechar",
      "fullscreen": "Tela Cheia",
      "progress": "Progresso: {percent}%"
    },
    fr: {
      "app.title": "Recettes Maison",
      "nav.all": "Toutes",
      "nav.skin": "Peau",
      "nav.lips": "Lèvres",
      "nav.hair": "Cheveux",
      "nav.masks": "Masques",
      "nav.hands": "Mains",
      "nav.nutrition": "Nutrition",
      "nav.wellness": "Bien-être",
      "nav.favorites": "Favoris",
      "nav.settings": "Paramètres",
      "favorites.title": "Mes Recettes Favorites",
      "settings.title": "Paramètres",
      "settings.theme": "Thème:",
      "settings.light": "Clair",
      "settings.dark": "Sombre",
      "settings.notifications": "Notifications:",
      "settings.language": "Langue:",
      "settings.save": "Enregistrer",
      "recipe.ingredients": "Ingrédients",
      "recipe.preparation": "Préparation",
      "recipe.use": "Utilisation",
      "recipe.recommendations": "Recommandations",
      "recipe.warnings": "Avertissements",
      "recipe.schedule": "Calendrier d'Utilisation",
      "recipe.schedule.info": "Utilisez cette recette pendant <strong>{days}</strong> jours pour voir des résultats optimaux.",
      "recipe.schedule.days": "Jours utilisés: {used} de {total}",
      "recipe.comments": "Commentaires",
      "recipe.comments.add": "Ajouter un Commentaire",
      "recipe.comments.placeholder": "Écrivez votre commentaire ici...",
      "recipe.comments.submit": "Soumettre",
      "recipe.download": "Télécharger la Recette",
      "recipe.favorite.add": "Ajouter aux Favoris",
      "recipe.favorite.remove": "Retirer des Favoris",
      "comments.no": "Aucun commentaire pour l'instant. Soyez le premier à commenter.",
      "comments.author": "Auteur",
      "comments.date": "Date",
      "modal.close": "Fermer",
      "fullscreen": "Plein Écran",
      "progress": "Progrès: {percent}%"
    },
    de: {
      "app.title": "Hausmittel",
      "nav.all": "Alle",
      "nav.skin": "Haut",
      "nav.lips": "Lippen",
      "nav.hair": "Haare",
      "nav.masks": "Masken",
      "nav.hands": "Hände",
      "nav.nutrition": "Ernährung",
      "nav.wellness": "Wohlbefinden",
      "nav.favorites": "Favoriten",
      "nav.settings": "Einstellungen",
      "favorites.title": "Meine Lieblingsrezepte",
      "settings.title": "Einstellungen",
      "settings.theme": "Thema:",
      "settings.light": "Hell",
      "settings.dark": "Dunkel",
      "settings.notifications": "Benachrichtigungen:",
      "settings.language": "Sprache:",
      "settings.save": "Speichern",
      "recipe.ingredients": "Zutaten",
      "recipe.preparation": "Zubereitung",
      "recipe.use": "Verwendung",
      "recipe.recommendations": "Empfehlungen",
      "recipe.warnings": "Warnungen",
      "recipe.schedule": "Verwendungsplan",
      "recipe.schedule.info": "Verwenden Sie dieses Rezept für <strong>{days}</strong> Tage, um optimale Ergebnisse zu sehen.",
      "recipe.schedule.days": "Verwendete Tage: {used} von {total}",
      "recipe.comments": "Kommentare",
      "recipe.comments.add": "Kommentar Hinzufügen",
      "recipe.comments.placeholder": "Schreiben Sie hier Ihren Kommentar...",
      "recipe.comments.submit": "Senden",
      "recipe.download": "Rezept Herunterladen",
      "recipe.favorite.add": "Zu Favoriten Hinzufügen",
      "recipe.favorite.remove": "Aus Favoriten Entfernen",
      "comments.no": "Noch keine Kommentare. Seien Sie der Erste, der kommentiert.",
      "comments.author": "Autor",
      "comments.date": "Datum",
      "modal.close": "Schließen",
      "fullscreen": "Vollbild",
      "progress": "Fortschritt: {percent}%"
    },
    it: {
      "app.title": "Rimedi Casalinghi",
      "nav.all": "Tutte",
      "nav.skin": "Pelle",
      "nav.lips": "Labbra",
      "nav.hair": "Capelli",
      "nav.masks": "Maschere",
      "nav.hands": "Mani",
      "nav.nutrition": "Nutrizione",
      "nav.wellness": "Benessere",
      "nav.favorites": "Preferiti",
      "nav.settings": "Impostazioni",
      "favorites.title": "Le Mie Ricette Preferite",
      "settings.title": "Impostazioni",
      "settings.theme": "Tema:",
      "settings.light": "Chiaro",
      "settings.dark": "Scuro",
      "settings.notifications": "Notifiche:",
      "settings.language": "Lingua:",
      "settings.save": "Salva",
      "recipe.ingredients": "Ingredienti",
      "recipe.preparation": "Preparazione",
      "recipe.use": "Uso",
      "recipe.recommendations": "Raccomandazioni",
      "recipe.warnings": "Avvertenze",
      "recipe.schedule": "Programma di Utilizzo",
      "recipe.schedule.info": "Usa questa ricetta per <strong>{days}</strong> giorni per vedere risultati ottimali.",
      "recipe.schedule.days": "Giorni utilizzati: {used} di {total}",
      "recipe.comments": "Commenti",
      "recipe.comments.add": "Aggiungi Commento",
      "recipe.comments.placeholder": "Scrivi il tuo commento qui...",
      "recipe.comments.submit": "Invia",
      "recipe.download": "Scarica Ricetta",
      "recipe.favorite.add": "Aggiungi ai Preferiti",
      "recipe.favorite.remove": "Rimuovi dai Preferiti",
      "comments.no": "Nessun commento ancora. Sii il primo a commentare.",
      "comments.author": "Autore",
      "comments.date": "Data",
      "modal.close": "Chiudi",
      "fullscreen": "Schermo Intero",
      "progress": "Progresso: {percent}%"
    },
    zh: {
      "app.title": "家庭食谱",
      "nav.all": "全部",
      "nav.skin": "皮肤",
      "nav.lips": "嘴唇",
      "nav.hair": "头发",
      "nav.masks": "面膜",
      "nav.hands": "手",
      "nav.nutrition": "营养",
      "nav.wellness": "健康",
      "nav.favorites": "收藏",
      "nav.settings": "设置",
      "favorites.title": "我的收藏食谱",
      "settings.title": "设置",
      "settings.theme": "主题:",
      "settings.light": "浅色",
      "settings.dark": "深色",
      "settings.notifications": "通知:",
      "settings.language": "语言:",
      "settings.save": "保存",
      "recipe.ingredients": "成分",
      "recipe.preparation": "准备",
      "recipe.use": "使用",
      "recipe.recommendations": "建议",
      "recipe.warnings": "警告",
      "recipe.schedule": "使用时间表",
      "recipe.schedule.info": "使用此配方 <strong>{days}</strong> 天以获得最佳效果。",
      "recipe.schedule.days": "已用天数: {used} / {total}",
      "recipe.comments": "评论",
      "recipe.comments.add": "添加评论",
      "recipe.comments.placeholder": "在这里写下您的评论...",
      "recipe.comments.submit": "提交",
      "recipe.download": "下载食谱",
      "recipe.favorite.add": "添加到收藏",
      "recipe.favorite.remove": "从收藏中移除",
      "comments.no": "暂无评论。成为第一个评论的人。",
      "comments.author": "作者",
      "comments.date": "日期",
      "modal.close": "关闭",
      "fullscreen": "全屏",
      "progress": "进度: {percent}%"
    },
    ja: {
      "app.title": "家庭薬",
      "nav.all": "すべて",
      "nav.skin": "肌",
      "nav.lips": "唇",
      "nav.hair": "髪",
      "nav.masks": "マスク",
      "nav.hands": "手",
      "nav.nutrition": "栄養",
      "nav.wellness": "健康",
      "nav.favorites": "お気に入り",
      "nav.settings": "設定",
      "favorites.title": "お気に入りのレシピ",
      "settings.title": "設定",
      "settings.theme": "テーマ:",
      "settings.light": "ライト",
      "settings.dark": "ダーク",
      "settings.notifications": "通知:",
      "settings.language": "言語:",
      "settings.save": "保存",
      "recipe.ingredients": "材料",
      "recipe.preparation": "準備",
      "recipe.use": "使用方法",
      "recipe.recommendations": "推奨",
      "recipe.warnings": "警告",
      "recipe.schedule": "使用スケジュール",
      "recipe.schedule.info": "最適な結果を得るには、このレシピを <strong>{days}</strong> 日間使用してください。",
      "recipe.schedule.days": "使用日数: {used} / {total}",
      "recipe.comments": "コメント",
      "recipe.comments.add": "コメントを追加",
      "recipe.comments.placeholder": "ここにコメントを書いてください...",
      "recipe.comments.submit": "送信",
      "recipe.download": "レシピをダウンロード",
      "recipe.favorite.add": "お気に入りに追加",
      "recipe.favorite.remove": "お気に入りから削除",
      "comments.no": "まだコメントはありません。最初のコメントを書いてください。",
      "comments.author": "著者",
      "comments.date": "日付",
      "modal.close": "閉じる",
      "fullscreen": "全画面",
      "progress": "進捗: {percent}%"
    },
    ru: {
      "app.title": "Домашние Рецепты",
      "nav.all": "Все",
      "nav.skin": "Кожа",
      "nav.lips": "Губы",
      "nav.hair": "Волосы",
      "nav.masks": "Маски",
      "nav.hands": "Руки",
      "nav.nutrition": "Питание",
      "nav.wellness": "Здоровье",
      "nav.favorites": "Избранное",
      "nav.settings": "Настройки",
      "favorites.title": "Мои Избранные Рецепты",
      "settings.title": "Настройки",
      "settings.theme": "Тема:",
      "settings.light": "Светлая",
      "settings.dark": "Темная",
      "settings.notifications": "Уведомления:",
      "settings.language": "Язык:",
      "settings.save": "Сохранить",
      "recipe.ingredients": "Ингредиенты",
      "recipe.preparation": "Приготовление",
      "recipe.use": "Использование",
      "recipe.recommendations": "Рекомендации",
      "recipe.warnings": "Предупреждения",
      "recipe.schedule": "График Использования",
      "recipe.schedule.info": "Используйте этот рецепт в течение <strong>{days}</strong> дней для достижения оптимальных результатов.",
      "recipe.schedule.days": "Использовано дней: {used} из {total}",
      "recipe.comments": "Комментарии",
      "recipe.comments.add": "Добавить Комментарий",
      "recipe.comments.placeholder": "Напишите ваш комментарий здесь...",
      "recipe.comments.submit": "Отправить",
      "recipe.download": "Скачать Рецепт",
      "recipe.favorite.add": "Добавить в Избранное",
      "recipe.favorite.remove": "Удалить из Избранного",
      "comments.no": "Пока нет комментариев. Будьте первым, кто прокомментирует.",
      "comments.author": "Автор",
      "comments.date": "Дата",
      "modal.close": "Закрыть",
      "fullscreen": "Полный Экран",
      "progress": "Прогресс: {percent}%"
    },
    ar: {
      "app.title": "وصفات منزلية",
      "nav.all": "الكل",
      "nav.skin": "الجلد",
      "nav.lips": "الشفاه",
      "nav.hair": "الشعر",
      "nav.masks": "الأقنعة",
      "nav.hands": "الأيدي",
      "nav.nutrition": "التغذية",
      "nav.wellness": "الصحة",
      "nav.favorites": "المفضلة",
      "nav.settings": "الإعدادات",
      "favorites.title": "وصفاتي المفضلة",
      "settings.title": "الإعدادات",
      "settings.theme": "السمة:",
      "settings.light": "فاتح",
      "settings.dark": "داكن",
      "settings.notifications": "الإشعارات:",
      "settings.language": "اللغة:",
      "settings.save": "حفظ",
      "recipe.ingredients": "المكونات",
      "recipe.preparation": "التحضير",
      "recipe.use": "الاستخدام",
      "recipe.recommendations": "التوصيات",
      "recipe.warnings": "التحذيرات",
      "recipe.schedule": "جدول الاستخدام",
      "recipe.schedule.info": "استخدم هذه الوصفة لمدة <strong>{days}</strong> يومًا لرؤية النتائج المثلى.",
      "recipe.schedule.days": "الأيام المستخدمة: {used} من {total}",
      "recipe.comments": "التعليقات",
      "recipe.comments.add": "إضافة تعليق",
      "recipe.comments.placeholder": "ا��تب تعليقك هنا...",
      "recipe.comments.submit": "إرسال",
      "recipe.download": "تحميل الوصفة",
      "recipe.favorite.add": "إضافة إلى المفضلة",
      "recipe.favorite.remove": "إزالة من المفضلة",
      "comments.no": "لا توجد تعليقات بعد. كن أول من يعلق.",
      "comments.author": "المؤلف",
      "comments.date": "التاريخ",
      "modal.close": "إغلاق",
      "fullscreen": "ملء الشاشة",
      "progress": "التقدم: {percent}%"
    }
  };

  /* =======================
     RECETAS (original, completo)
     =======================
     - Copiado exactamente desde tu script original, sin eliminar entradas.
  */
  const recetas = [
    {
      id: 1,
      titulo: "Mascarilla de miel y avena",
      categoria: "piel",
      imagen: 'https://cdn0.uncomo.com/es/posts/2/4/8/como_hacer_una_mascarilla_de_avena_y_miel_29842_orig.jpg',
      ingredientes: ["2 cucharadas de miel", "1 cucharada de avena en polvo", "1 cucharada de yogur natural"],
      preparacion: "Mezclar todos los ingredientes hasta obtener una pasta homogénea. Aplicar sobre el rostro limpio y dejar actuar 20 minutos. Enjuagar con agua tibia.",
      uso: "2 veces por semana",
      recomendaciones: "Ideal para pieles sensibles o con acné. La miel tiene propiedades antibacterianas y la avena calma la irritación.",
      advertencias: "No usar si eres alérgico a alguno de los ingredientes. Hacer una prueba en una pequeña zona de la piel antes de usar.",
      duracion: 7,
      tiempoRecomendado: 21,
      comentarios: []
    },
    {
      id: 2,
      titulo: "Bálsamo labial de cacao",
      categoria: "labios",
      imagen: 'https://mejorconsalud.as.com/wp-content/uploads/2015/01/balsamo.jpg',
      ingredientes: ["1 cucharada de cera de abejas", "1 cucharada de manteca de cacao", "1 cucharadita de aceite de coco"],
      preparacion: "Derretir la cera de abejas al baño María. Agregar la manteca de cacao y el aceite de coco. Mezclar bien y verter en un recipiente pequeño. Dejar enfriar hasta solidificar.",
      uso: "Aplicar en los labios cuando sea necesario",
      recomendaciones: "Mantiene los labios hidratados por horas. Puedes añadir una gota de vitamina E para extra nutrición.",
      advertencias: "Conservar en lugar fresco. Si notas irritación, discontinuar su uso.",
      duracion: 30,
      tiempoRecomendado: 60,
      comentarios: []
    },
    {
      id: 3,
      titulo: "Acondicionador de palta",
      categoria: "cabello",
      imagen: 'https://mejorconsalud.as.com/wp-content/uploads/2014/06/Aguacate-acondicionador.jpg?auto=webp&quality=7500&width=1920&crop=16:9,smart,safe&format=webp&optimize=medium&dpr=2&fit=cover&fm=webp&q=75&w=1920&h=1080',
      ingredientes: ["1/2 palta maduro", "1 cucharada de aceite de oliva", "1 cucharada de miel"],
      preparacion: "Machacar la palta hasta obtener un puré. Agregar el aceite de oliva y la miel. Mezclar bien. Aplicar sobre el cabello húmedo, dejar actuar 30 minutos y lavar normalmente.",
      uso: "1 vez por semana",
      recomendaciones: "Ideal para cabellos secos o dañados. la palta aporta grasas saludables que nutren el cabello.",
      advertencias: "Enjuagar bien para evitar residuos. No usar si tienes el cuero cabelludo muy graso.",
      duracion: 14,
      tiempoRecomendado: 30,
      comentarios: []
    },
    {
      id: 4,
      titulo: "Exfoliante de café y azúcar",
      categoria: "piel",
      imagen: 'https://media.istockphoto.com/id/1212541934/es/foto/hacer-cero-residuos-exfoliaci%C3%B3n-corporal-libre-t%C3%B3xica-caf%C3%A9-diy-az%C3%BAcar-exfoliante-corporal-de.jpg?s=612x612&w=0&k=20&c=pMT1Gc2cQqw1ulmqqbJ4PMC1jRkixdu3HOMSyKOk42o=',
      ingredientes: ["2 cucharadas de café molido", "2 cucharadas de azúcar morena", "1 cucharada de aceite de coco"],
      preparacion: "Mezclar todos los ingredientes hasta obtener una pasta. Masajear sobre la piel húmeda con movimientos circulares. Enjuagar con agua tibia.",
      uso: "1 vez por semana",
      recomendaciones: "Elimina células muertas y activa la circulación. El café ayuda a reducir la celulitis.",
      advertencias: "No usar en piel irritada o con cortaduras. Evitar el área de los ojos.",
      duracion: 7,
      tiempoRecomendado: 28,
      comentarios: []
    },
    {
      id: 5,
      titulo: "Tónico de manzanilla",
      categoria: "piel",
      imagen:
        'https://cloudfront-us-east-1.images.arcpublishing.com/eluniversal/S4D6E2CGKVGARARAXKC2USXOX4.jpg',
      ingredientes: ["1 taza de agua", "2 bolsitas de té de manzanilla", "1 cucharada de vinagre de manzana"],
      preparacion: "Hervir el agua y añadir las bolsitas de té. Dejar enfriar. Agregar el vinagre de manzana. Guardar en un frasco limpio.",
      uso: "Aplicar con un algodón después de lavar el rostro",
      recomendaciones: "Calma la piel y equilibra el pH. Ideal para pieles sensibles o con rosácea.",
      advertencias: "Conservar en refrigeración. Usar dentro de los 5 días.",
      duracion: 5,
      tiempoRecomendado: 30,
      comentarios: []
    },
    {
      id: 6,
      titulo: "Mascarilla de plátano para cabello",
      categoria: "cabello",
      imagen: 'https://www.cocinavital.mx/wp-content/uploads/2019/02/mascarilla-platano-miel-cabello-sedoso.jpg',
      ingredientes: ["1 plátano maduro", "1 huevo", "1 cucharada de miel"],
      preparacion: "Machacar el plátano hasta obtener un puré sin grumos. Agregar el huevo y la miel. Mezclar bien. Aplicar sobre el cabello húmedo, dejar actuar 30 minutos y lavar normalmente.",
      uso: "1 vez por semana",
      recomendaciones: "El plátano aporta potasio que fortalece el cabello. El huevo aporta proteínas.",
      advertencias: "Enjuagar bien con agua fría para que el huevo no se cuaje. No usar si tienes alergia al huevo.",
      duracion: 7,
      tiempoRecomendado: 21,
      comentarios: []
    },
    {
      id: 7,
      titulo: "Crema de manos de caléndula",
      categoria: "manos",
      imagen: 'https://cdn0.uncomo.com/es/posts/6/8/5/como_hacer_crema_de_calendula_en_casa_43586_orig.jpg',
      ingredientes: ["1/4 taza de aceite de coco", "2 cucharadas de cera de abejas", "1 cucharada de infusión de caléndula"],
      preparacion: "Derretir la cera de abejas y el aceite de coco al baño María. Agregar la infusión de caléndula. Verter en un frasco y dejar enfriar.",
      uso: "Aplicar en las manos cuando sea necesario",
      recomendaciones: "La caléndula tiene propiedades antiinflamatorias y cicatrizantes. Ideal para manos agrietadas.",
      advertencias: "Conservar en lugar fresco. Si notas irritación, discontinuar su uso.",
      duracion: 30,
      tiempoRecomendado: 60,
      comentarios: []
    },
    {
      id: 8,
      titulo: "Bebida detox de jengibre y limón",
      categoria: "nutricion",
      imagen: 'https://live.hsmob.io/storage/images/recetaslight.adelgazar.net/recetaslight.adelgazar.net_wp-content_agua-detox-limon-pepino.jpg',
      ingredientes: ["1 trozo de jengibre fresco", "1 limón", "1 litro de agua", "1 cucharada de miel (opcional)"],
      preparacion: "Cortar el jengibre en rodajas finas. Hervir el agua y añadir el jengibre. Dejar reposar 10 minutos. Añadir el jugo de limón y la miel si se desea.",
      uso: "Tomar 1 vaso en ayunas",
      recomendaciones: "Ayuda a depurar el organismo y mejorar la digestión. El jengibre tiene propiedades antiinflamatorias.",
      advertencias: "No consumir si tienes úlceras o gastritis. Consultar a un médico si estás embarazada.",
      duracion: 1,
      tiempoRecomendado: 30,
      comentarios: []
    },
    {
      id: 9,
      titulo: "Aceite relajante de lavanda",
      categoria: "bienestar",
      imagen: 'https://granvelada.com/blog/wp-content/uploads/2015/03/aceite-de-lavanda-casero.jpg',
      ingredientes: ["1/2 taza de aceite de almendras", "10 gotas de aceite esencial de lavanda"],
      preparacion: "Mezclar el aceite de almendras con el aceite esencial de lavanda. Guardar en un frasco oscuro.",
      uso: "Masajear sobre el cuerpo o añadir al agua del baño",
      recomendaciones: "La lavanda tiene propiedades relajantes que ayudan a combatir el estrés y mejorar el sueño.",
      advertencias: "No usar en piel irritada. Evitar el contacto con los ojos. No ingerir.",
      duracion: 90,
      tiempoRecomendado: 120,
      comentarios: []
    },
    {
      id: 10,
      titulo: "Mascarilla de arcilla verde",
      categoria: "mascarillas",
      imagen:
        'https://argileduvelay.com/wp-content/uploads/2022/10/masque-visage-argile-verte-argile-du-velay.jpg',
      ingredientes: ["2 cucharadas de arcilla verde", "agua mineral o floral"],
      preparacion: "Mezclar la arcilla con agua hasta obtener una pasta homogénea. Aplicar sobre el rostro limpio, evitando el contorno de ojos. Dejar actuar 15 minutos y retirar con agua tibia.",
      uso: "1 vez por semana",
      recomendaciones: "Purifica la piel y absorbe el exceso de grasa. Ideal para pieles mixtas o grasas.",
      advertencias: "No dejar que la mascarilla se seque completamente. Si la piel se enrojece, aplicar menos tiempo.",
      duracion: 7,
      tiempoRecomendado: 28,
      comentarios: []
    },
    {
      id: 11,
      titulo: "Tónico de té verde",
      categoria: "piel",
      imagen: 'https://ajedrea.com/wp-content/uploads/2013/03/como-hacer-hammamelis.jpg',
      ingredientes: ["1 taza de agua", "1 bolsita de té verde", "1 cucharada de hamamelis"],
      preparacion: "Preparar el té verde y dejar enfriar. Agregar el hamamelis. Guardar en un frasco limpio.",
      uso: "Aplicar con un algodón después de lavar el rostro",
      recomendaciones: "El té verde tiene antioxidantes que combaten el envejecimiento. El hamamelis es astringente.",
      advertencias: "Conservar en refrigeración. Usar dentro de los 5 días.",
      duracion: 5,
      tiempoRecomendado: 30,
      comentarios: []
    },
    {
      id: 12,
      titulo: "Bálsamo labial de betún",
      categoria: "labios",
      imagen: 'https://cdn0.uncomo.com/es/posts/0/8/7/como_hacer_balsamo_labial_con_manteca_de_karite_40780_600.jpg',
      ingredientes: ["1 cucharada de manteca de karité", "1 cucharada de cera de abejas", "1 cucharadita de aceite de vitamina E"],
      preparacion: "Derretir la manteca de karité y la cera de abejas al baño María. Agregar el aceite de vitamina E. Verter en un recipiente pequeño y dejar enfriar.",
      uso: "Aplicar en los labios cuando sea necesario",
      recomendaciones: "Mantiene los labios hidratados y protegidos. La vitamina E ayuda a reparar la piel.",
      advertencias: "Conservar en lugar fresco. Si notas irritación, discontinuar su uso.",
      duracion: 60,
      tiempoRecomendado: 90,
      comentarios: []
    },
    {
      id: 13,
      titulo: "Acondicionador de yogur y miel",
      categoria: "cabello",
      imagen: 'https://okdiario.com/img/2019/12/20/mascarilla-de-miel-y-yogur-para-el-cabello.jpg',
      ingredientes: ["1/2 taza de yogur natural", "1 cucharada de miel", "1 huevo"],
      preparacion: "Mezclar el yogur, la miel y el huevo hasta obtener una mezcla homogénea. Aplicar sobre el cabello húmedo, dejar actuar 20 minutos y lavar normalmente.",
      uso: "1 vez por semana",
      recomendaciones: "El yogur ayuda a suavizar el cabello. La miel aporta brillo y el huevo proteínas.",
      advertencias: "Enjuagar bien con agua fría para que el huevo no se cuaje. No usar si tienes alergia al huevo.",
      duracion: 7,
      tiempoRecomendado: 21,
      comentarios: []
    },
    {
      id: 14,
      titulo: "Exfoliante de azúcar y limón",
      categoria: "piel",
      imagen: 'https://i0.wp.com/evaevuxxy.com/wp-content/uploads/2017/09/lemon-91537_640.jpg?resize=697%2C464',
      ingredientes: ["2 cucharadas de azúcar", "1 cucharada de aceite de oliva", "1/2 limón"],
      preparacion: "Mezclar el azúcar con el aceite de oliva. Añadir el jugo de medio limón. Mezclar bien. Masajear sobre la piel húmeda con movimientos circulares. Enjuagar con agua tibia.",
      uso: "1 vez por semana",
      recomendaciones: "Elimina células muertas y aclara la piel. El limón tiene propiedades blanqueadoras.",
      advertencias: "No usar en piel sensible o irritada. Evitar la exposición al sol después de usar.",
      duracion: 7,
      tiempoRecomendado: 28,
      comentarios: []
    },
    {
      id: 15,
      titulo: "Mascarilla de papaya",
      categoria: "piel",
      imagen: 'https://media.mdzol.com/p/9ed3a192a9814211ac6a119a826675be/adjuntos/373/imagenes/001/026/0001026550/760x0/smart/muchas-mascarillas-ingredientes-naturales-producen-increibles-resultados-la-piel-foto-gastrolab.png',
      ingredientes: ["1/4 taza de papaya madura", "1 cucharada de miel"],
      preparacion: "Machacar la papaya hasta obtener un puré. Agregar la miel y mezclar bien. Aplicar sobre el rostro limpio, dejar actuar 20 minutos y enjuagar.",
      uso: "1 vez por semana",
      recomendaciones: "La papaya contiene enzimas que exfolian suavemente la piel. La miel hidrata y nutre.",
      advertencias: "No usar si eres alérgico a la papaya. Hacer una prueba en una pequeña zona de la piel antes de usar.",
      duracion: 7,
      tiempoRecomendado: 21,
      comentarios: []
    },
    {
      id: 16,
      titulo: "Bálsamo labial de menta",
      categoria: "labios",
      imagen: 'https://spacionatural.cl/cdn/shop/articles/Balsamo-labial-vegano-1024x819-1_1a812749-5872-4f77-8370-8fc405c4913e.jpg?v=1737486272&width=2048',
      ingredientes: ["1 cucharada de cera de abejas", "1 cucharada de aceite de coco", "3 gotas de aceite esencial de menta"],
      preparacion: "Derretir la cera de abejas y el aceite de coco al baño María. Agregar el aceite esencial de menta. Verter en un recipiente pequeño y dejar enfriar.",
      uso: "Aplicar en los labios cuando sea necesario",
      recomendaciones: "La menta refresca los labios y alivia la sensación de sequedad.",
      advertencias: "Conservar en lugar fresco. Si notas irritación, discontinuar su uso.",
      duracion: 30,
      tiempoRecomendado: 60,
      comentarios: []
    },
    {
      id: 17,
      titulo: "Acondicionador de aloe vera",
      categoria: "cabello",
      imagen: 'https://www.foamie.mx/cdn/shop/products/aloeveraplanta.jpg?v=1622130728',
      ingredientes: ["1/2 taza de gel de aloe vera", "2 cucharadas de aceite de coco", "1 cucharada de miel"],
      preparacion: "Mezclar todos los ingredientes hasta obtener una mezcla homogénea. Aplicar sobre el cabello húmedo, dejar actuar 30 minutos y lavar normalmente.",
      uso: "1 vez por semana",
      recomendaciones: "El aloe vera hidrata y repara el cabello dañado. El aceite de coco nutre profundamente.",
      advertencias: "Enjuagar bien para evitar residuos. No usar si tienes el cuero cabelludo muy graso.",
      duracion: 14,
      tiempoRecomendado: 30,
      comentarios: []
    },
    {
      id: 18,
      titulo: "Crema de manos de avena",
      categoria: "manos",
      imagen: 'https://www.laprensa.hn/binrepository/1160x580/70c0/1020d580/none/11004/YWCD/manos.11_LP892452_MG80208532.jpg',
      ingredientes: ["1/4 taza de avena en polvo", "1/4 taza de agua caliente", "2 cucharadas de aceite de oliva"],
      preparación: "Mezclar la avena con el agua caliente hasta formar una pasta. Agregar el aceite de oliva y mezclar bien. Aplicar sobre las manos y dejar actuar 15 minutos. Enjuagar.",
      uso: "2 veces por semana",
      recomendaciones: "La avena calma la piel irritada y el aceite de oliva hidrata profundamente.",
      advertencias: "Si tienes alergia a la avena, no usar esta receta.",
      duracion: 7,
      tiempoRecomendado: 21,
      comentarios: []
    },
    {
      id: 19,
      titulo: "Bebida energética de espinacas",
      categoria: "nutricion",
      imagen: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhWbqbe8Bd13O1Q_k3LY9Z8BC-d2sDsunw0WOCtu0dzram1AP4Ld9fZJC93zZ-Sk-1-DaqpVZ3KlZMh5oxjALwLdvgKY231ekMFGHAg400d-1UYIUCN2ffXhll0ehgVNlnMQXrUKsMdeOM/s1600/Pl%C3%A1tano+y+espinacas.jpg',
      ingredientes: ["1 taza de espinacas frescas", "1 plátano", "1 taza de leche de almendras", "1 cucharada de miel"],
      preparacion: "Licuar todos los ingredientes hasta obtener una mezcla homogénea. Servir inmediatamente.",
      uso: "Tomar 1 vaso en la mañana",
      recomendaciones: "Las espinacas aportan hierro y vitaminas. El plátano da energía natural.",
      advertencias: "No consumir si eres alérgico a alguno de los ingredientes. Consultar a un médico si tienes problemas renales.",
      duracion: 1,
      tiempoRecomendado: 7,
      comentarios: []
    },
    {
      id: 20,
      titulo: "Aceite de masaje con canela",
      categoria: "bienestar",
      imagen: 'https://www.mundoaceitedeoliva.com/wp-content/uploads/2024/01/Frasco-de-vidrio-para-conservar-aceite-aromatizado-1024x585.jpg',
      ingredientes: ["1/2 taza de aceite de coco", "1 cucharadita de canela en polvo", "5 gotas de aceite esencial de naranja"],
      preparacion: "Calentar ligeramente el aceite de coco. Agregar la canela y el aceite esencial de naranja. Mezclar bien.",
      uso: "Masajear sobre el cuerpo",
      recomendaciones: "La canela mejora la circulación y la naranja eleva el ánimo. Ideal para masajes relajantes.",
      advertencias: "No usar en piel sensible o irritada. Evitar el contacto con los ojos. No ingerir.",
      duracion: 30,
      tiempoRecomendado: 60,
      comentarios: []
    },
    {
      id: 21,
      titulo: "Mascarilla de yogur y fresa",
      categoria: "mascarillas",
      imagen: 'https://i.pinimg.com/736x/14/52/f1/1452f15aebe8efcfba445e1d1a185319.jpg',
      ingredientes: ["3 fresas maduras", "2 cucharadas de yogur natural", "1 cucharada de miel"],
      preparacion: "Machacar las fresas hasta obtener un puré. Agregar el yogur y la miel. Mezclar bien. Aplicar sobre el rostro limpio, dejar actuar 15 minutos y enjuagar.",
      uso: "1 vez por semana",
      recomendaciones: "Las fresas contienen ácido salicílico que exfolia la piel. El yogur y la miel hidratan.",
      advertencias: "No usar si eres alérgico a las fresas. Hacer una prueba en una pequeña zona de la piel antes de usar.",
      duracion: 7,
      tiempoRecomendado: 21,
      comentarios: []
    },
    {
      id: 22,
      titulo: "Tónico de pepino",
      categoria: "piel",
      imagen: 'https://cloudfront-us-east-1.images.arcpublishing.com/infobae/44CVWVB73FHGTO6WUUZOFZ5I3I.jpg',
      ingredientes: ["1/2 pepino", "1/4 taza de agua de rosas"],
      preparacion: "Licuar el pepino y colar el jugo. Mezclar con el agua de rosas. Guardar en un frasco limpio.",
      uso: "Aplicar con un algodón después de lavar el rostro",
      recomendaciones: "El pepino refresca y calma la piel. El agua de rosas equilibra el pH.",
      advertencias: "Conservar en refrigeración. Usar dentro de los 3 días.",
      duracion: 3,
      tiempoRecomendado: 14,
      comentarios: []
    },
    {
      id: 23,
      titulo: "Bálsamo labial de cacao y vainilla",
      categoria: "labios",
      imagen: 'https://www.esturirafi.com/wp-content/uploads/2019/11/como-hacer-balsamo-labial-receta-casero.jpg',
      ingredientes: ["1 cucharada de manteca de cacao", "1 cucharada de cera de abejas", "1/2 cucharadita de extracto de vainilla"],
      preparacion: "Derretir la manteca de cacao y la cera de abejas al baño María. Agregar el extracto de vainilla. Verter en un recipiente pequeño y dejar enfriar.",
      uso: "Aplicar en los labios cuando sea necesario",
      recomendaciones: "Mantiene los labios hidratados y con un aroma agradable a vainilla.",
      advertencias: "Conservar en lugar fresco. Si notas irritación, discontinuar su uso.",
      duracion: 45,
      tiempoRecomendado: 90,
      comentarios: []
    },
    {
      id: 24,
      titulo: "Acondicionador de palta y mayonesa",
      categoria: "cabello",
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTntj6Z8IdkmuVwsCe71IUlpJnQgvsUxwoFFg&s',
      ingredientes: ["1/2 palta maduro", "2 cucharadas de mayonesa", "1 cucharada de aceite de oliva"],
      preparacion: "Machacar la palta hasta obtener un puré. Agregar la mayonesa y el aceite de oliva. Mezclar bien. Aplicar sobre el cabello húmedo, dejar actuar 30 minutos y lavar normalmente.",
      uso: "1 vez por semana",
      recomendaciones: "la palta y la mayonesa aportan grasas que nutren profundamente el cabello seco.",
      advertencias: "Enjuagar bien para evitar residuos. No usar si tienes el cuero cabelludo muy graso.",
      duracion: 14,
      tiempoRecomendado: 30,
      comentarios: []
    },
    {
      id: 25,
      titulo: "Exfoliante de sal marina",
      categoria: "piel",
      imagen: 'https://cdn0.uncomo.com/es/posts/9/8/1/como_exfoliar_la_piel_con_sal_marina_45189_orig.jpg',
      ingredientes: ["2 cucharadas de sal marina", "1 cucharada de aceite de almendras", "1 cucharadita de jugo de limón"],
      preparacion: "Mezclar la sal marina con el aceite de almendras. Agregar el jugo de limón. Mezclar bien. Masajear sobre la piel húmeda con movimientos circulares. Enjuagar con agua tibia.",
      uso: "1 vez por semana",
      recomendaciones: "La sal marina elimina células muertas y mejora la circulación. El limón aclara la piel.",
      advertencias: "No usar en piel sensible o irritada. Evitar la exposición al sol después de usar.",
      duracion: 7,
      tiempoRecomendado: 28,
      comentarios: []
    },
    {
      id: 26,
      titulo: "Mascarilla de zanahoria",
      categoria: "piel",
      imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQq2bafoRXEr08hFS60B8pmxZbam4WMJQrp2VWWxOvPQp-20QzbjTLHP_ed214fvXcINo&usqp=CAU',
      ingredientes: ["1 zanahoria pequeña cocida", "1 cucharada de miel", "1 cucharada de yogur natural"],
      preparacion: "Machacar la zanahoria cocida hasta obtener un puré. Agregar la miel y el yogur. Mezclar bien. Aplicar sobre el rostro limpio, dejar actuar 20 minutos y enjuagar.",
      uso: "1 vez por semana",
      recomendaciones: "La zanahoria aporta betacarotenos que dan brillo a la piel. La miel y el yogur hidratan.",
      advertencias: "No usar si eres alérgico a la zanahoria. Hacer una prueba en una pequeña zona de la piel antes de usar.",
      duracion: 7,
      tiempoRecomendado: 21,
      comentarios: []
    },
    {
      id: 27,
      titulo: "Ungüento cicatrizante de aloe y caléndula",
      categoria: "piel",
      imagen: "https://i.ytimg.com/vi/1Iv43MFZGr8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD-N4Yrs4hB9SVUzAxACiFT9tGalA",
      ingredientes: [
        "2 cucharadas de gel de aloe vera",
        "2 cucharadas de aceite de caléndula",
        "1 cucharadita de cera de abejas"
      ],
      preparacion: "Derrite la cera de abejas a baño María, añade el aloe y el aceite. Mezcla hasta integrar. Guarda en un frasco pequeño.",
      uso: "Aplicar sobre heridas limpias, quemaduras leves o cicatrices 2 veces al día.",
      recomendaciones: "Ideal para acelerar la cicatrización y calmar la piel irritada.",
      advertencias: "No aplicar sobre heridas abiertas profundas o infecciones.",
      duracion: 15,
      tiempoRecomendado: 30,
      comentarios: []
    },
    {
      id: 28,
      titulo: "Crema antiestrías natural",
      categoria: "piel",
      imagen: "https://cdn0.uncomo.com/es/posts/4/6/1/otros_remedios_caseros_para_las_estrias_blancas_44164_3_600.jpg",
      ingredientes: [
        "2 cucharadas de manteca de cacao",
        "2 cucharadas de aceite de almendras",
        "1 cucharadita de aceite de rosa mosqueta"
      ],
      preparacion: "Derrite la manteca de cacao, mezcla con los aceites y deja enfriar en un frasco. Aplica sobre zonas propensas a estrías.",
      uso: "2 veces al día, masajeando hasta absorber.",
      recomendaciones: "Previene y mejora la apariencia de estrías.",
      advertencias: "No usar si eres alérgico a frutos secos.",
      duracion: 30,
      tiempoRecomendado: 60,
      comentarios: []
    },
    {
      id: 29,
      titulo: "Gel refrescante post-solar",
      categoria: "piel",
      imagen: "https://content.cuerpomente.com/medio/2025/07/23/gel-de-aloe-vera_22e7d9b3_1320432195_250723204303_900x900.webp",
      ingredientes: [
        "4 cucharadas de gel de aloe vera",
        "1 cucharada de agua de rosas",
        "5 gotas de aceite esencial de lavanda"
      ],
      preparacion: "Mezcla todos los ingredientes y guarda en un envase limpio en la nevera. Aplica frío sobre la piel.",
      uso: "Después de la exposición solar, varias veces al día si es necesario.",
      recomendaciones: "Calma quemaduras solares leves e hidrata.",
      advertencias: "No aplicar en quemaduras graves.",
      duracion: 7,
      tiempoRecomendado: 14,
      comentarios: []
    },
    {
      id: 30,
      titulo: "Aceite corporal antiestrías",
      categoria: "bienestar",
      imagen: "https://mejorconsalud.as.com/wp-content/uploads/2015/10/Aceite-de-coco2-500x336.jpg?auto=webp&quality=7500&width=1920&crop=16:9,smart,safe&format=webp&optimize=medium&dpr=2&fit=cover&fm=webp&q=75&w=1920&h=1080",
      ingredientes: [
        "50 ml de aceite de almendras",
        "20 ml de aceite de coco",
        "10 gotas de aceite esencial de naranja"
      ],
      preparacion: "Mezcla todos los aceites y guarda en un frasco oscuro. Usa diariamente en zonas propensas.",
      uso: "Después de la ducha, masajeando en abdomen, muslos y caderas.",
      recomendaciones: "Previene nuevas estrías y mejora la elasticidad.",
      advertencias: "No usar aceites esenciales durante el embarazo sin consultar.",
      duracion: 60,
      tiempoRecomendado: 90,
      comentarios: []
    },
    {
      id: 31,
      titulo: "Mascarilla para manchas de cúrcuma",
      categoria: "piel",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0C58g-_X2xP6lMIo0eZffGgjElQBXaiplaw&s",
      ingredientes: [
        "1 cucharadita de cúrcuma en polvo",
        "1 cucharada de yogur natural",
        "1 cucharadita de miel"
      ],
      preparacion: "Mezcla todos los ingredientes y aplica en las manchas. Deja actuar 20 minutos y enjuaga.",
      uso: "2 veces por semana.",
      recomendaciones: "Aclara manchas y unifica el tono de la piel.",
      advertencias: "La cúrcuma puede manchar temporalmente la piel clara.",
      duracion: 7,
      tiempoRecomendado: 21,
      comentarios: []
    },
    {
      id: 32,
      titulo: "Bálsamo cicatrizante de miel y propóleo",
      categoria: "manos",
      imagen: "https://cloudfront-us-east-1.images.arcpublishing.com/infobae/OAXWVHF53NFEDNMEILXDOY7YJI.jpg",
      ingredientes: [
        "2 cucharadas de miel",
        "1 cucharadita de extracto de propóleo",
        "1 cucharadita de aceite de oliva"
      ],
      preparacion: "Mezcla todos los ingredientes y aplica en la herida o zona a tratar. Cubre si es necesario.",
      uso: "2 veces al día.",
      recomendaciones: "Acelera la curación de cortes y grietas.",
      advertencias: "No usar si alérgico a productos de abeja.",
      duracion: 15,
      tiempoRecomendado: 30,
      comentarios: []
    },
    {
      id: 33,
      titulo: "Loción calmante de avena y manzanilla",
      categoria: "piel",
      imagen: "https://content.cuerpomente.com/medio/2024/10/04/mascarilla-avena_17af969a_519086238_241004090153_900x900.jpg",
      ingredientes: [
        "1 taza de agua",
        "2 cucharadas de avena",
        "1 bolsita de té de manzanilla"
      ],
      preparacion: "Hierve el agua con la avena y la manzanilla 10 minutos. Cuela, enfría y aplica con algodón.",
      uso: "Varias veces al día sobre irritaciones y picor.",
      recomendaciones: "Alivia picor y enrojecimiento de piel sensible.",
      advertencias: "Conservar en nevera. Usar máximo 2 días.",
      duracion: 2,
      tiempoRecomendado: 7,
      comentarios: []
    },
    {
      id: 34,
      titulo: "Mascarilla nutritiva de calabaza",
      categoria: "mascarillas",
      imagen: "https://tvazteca.brightspotcdn.com/e9/c8/430c962a4a669e423c01bc40d068/mascarillas-con-calabaza-para-una-piel-tersa.jpg",
      ingredientes: [
        "2 cucharadas de puré de calabaza cocida",
        "1 cucharada de yogur natural",
        "1 cucharadita de miel"
      ],
      preparacion: "Mezcla todo y aplica en el rostro limpio. Deja actuar 15 minutos y enjuaga con agua tibia.",
      uso: "1 vez por semana.",
      recomendaciones: "Nutre y da brillo al rostro apagado.",
      advertencias: "No usar si eres alérgico a la calabaza o lácteos.",
      duracion: 7,
      tiempoRecomendado: 21,
      comentarios: []
    },
    {
      id: 35,
      titulo: "Crema reparadora para talones agrietados",
      categoria: "manos",
      imagen: "https://imagenes.20minutos.es/files/image_1280_720/uploads/imagenes/2022/01/05/general-pies-hidratados.jpeg",
      ingredientes: [
        "2 cucharadas de vaselina",
        "1 cucharada de aceite de coco",
        "5 gotas de aceite esencial de menta"
      ],
      preparacion: "Mezcla bien los ingredientes y aplica en talones limpios antes de dormir. Cubre con calcetines.",
      uso: "Cada noche hasta mejoría.",
      recomendaciones: "Repara y suaviza la piel muy seca y agrietada.",
      advertencias: "No usar aceites esenciales en niños pequeños.",
      duracion: 15,
      tiempoRecomendado: 30,
      comentarios: []
    },
    {
      id: 1001,
      titulo: "Inchicapi ligero saludable",
      categoria: "cuñumbuque",
      imagen: "https://comedera.com/wp-content/uploads/sites/9/2022/07/Inchicapi-de-gallina-shutterstock_1317760745.jpg?fit=1316,971&crop=0px,116px,1316px,740px",
      ingredientes: [
        "1 pechuga de pollo o gallina",
        "3 cucharadas de maní molido",
        "1 ramita de culantro picado",
        "1 diente de ajo picado",
        "1 litro de agua",
        "Pizca de sal (al gusto, poca)",
        "No agregar grasa/aceite",
        "Opcional: yuca troceada"
      ],
      preparacion: "1. Cocina la carne en el litro de agua, agrega ajo y sal. 2. Cuando esté blando, añade el maní molido y el culantro. 3. Cocina a fuego lento removiendo hasta que espese un poco. 4. Si usas yuca, agrégala en trozos al principio. 5. Sirve tibio.",
      uso: "Consumir hasta 2 veces por semana como parte de una alimentación equilibrada.",
      recomendaciones: "Aporta proteínas, colágeno natural y energía de forma saludable. Ideal para quienes buscan mejorar piel y recuperación física.",
      advertencias: "Evitar si tienes alergia al maní. No agregar grasa ni frituras.",
      duracion: 7,
      tiempoRecomendado: 21,
      comentarios: []
    },
    {
      id: 1002,
      titulo: "Chapo sin azúcar",
      categoria: "cuñumbuque",
      imagen: "https://aventuras.pe/blog/wp-content/uploads/2022/12/chapo-de-platano.jpg",
      ingredientes: [
        "6 plátanos maduros cocidos",
        "1 litro de agua",
        "Canela en rama (opcional)"
      ],
      preparacion: "1. Pela y cocina los plátanos maduros. 2. Hazlos puré y licua con el litro de agua. 3. Si deseas, añade canela y vuelve a hervir unos minutos. 4. Servir tibio o frío.",
      uso: "Reemplaza dulces o snacks procesados, ideal como desayuno o media tarde.",
      recomendaciones: "Aporta energía, potasio, mejora la hidratación de la piel y es una opción de merienda saludable.",
      advertencias: "Evitar si tienes diabetes o intolerancia a los plátanos. No agregar azúcar.",
      duracion: 7,
      tiempoRecomendado: 30,
      comentarios: []
    },
    {
      id: 1003,
      titulo: "Yuca con cocona y aceite natural",
      categoria: "cuñumbuque",
      imagen: "https://www.recetasnestle.com.pe/sites/default/files/styles/crop_article_banner_desktop_nes/public/2024-03/como-cocinar-con-yuca.webp?itok=cec635Bn",
      ingredientes: [
        "4 yucas medianas (peladas y cocidas)",
        "1 cocona madura (o puedes usar limón en su lugar)",
        "2 cucharadas de aceite vegetal natural (coco, oliva, maíz)",
        "Perejil o culantro picado",
        "Pizca de sal"
      ],
      preparacion: "1. Cocina la yuca hasta que esté blanda y córtala en tiras o cubos. 2. Pica la cocona (o exprime limón), mézclala con las yucas en un bol. 3. Agrega el aceite natural, el perejil o culantro y la sal. 4. Mezcla bien y sirve fresca como acompañante.",
      uso: "Consumir como guarnición, ensalada o snack 2-3 veces por semana.",
      recomendaciones: "Limpia el organismo, mejora la digestión y aporta fibra, hidratación y vitaminas.",
      advertencias: "Evitar en personas con problemas estomacales agudos. Si usas cocona, preferir cocona fresca.",
      duracion: 7,
      tiempoRecomendado: 21,
      comentarios: []
    },
    {
      id: 2001,
      titulo: "Infusión de Paico",
      categoria: "cuñumbuque",
      imagen: "https://lanotadigital.com.ar/wp-content/uploads/2016/12/paico-chenopodium-ambrosioide.jpg",
      ingredientes: [
        "3–5 hojas frescas de paico",
        "1 taza de agua"
      ],
      preparacion: "Hervir el agua, agregar las hojas de paico, tapar y dejar reposar 5 minutos. Colar y tomar tibio.",
      uso: "1 vez al día, durante un máximo de 3-5 días.",
      recomendaciones: "Tradicionalmente usado para parásitos, dolor de estómago, gases e inflamación. Preferir hojas frescas y usar por poco tiempo.",
      advertencias: "No tomar en exceso ni durante periodos prolongados. No apto para embarazadas ni niños muy pequeños.",
      duracion: 3,
      tiempoRecomendado: 5,
      comentarios: []
    },
    {
      id: 2002,
      titulo: "Infusión de Ingüiri (jengibre amazónico)",
      categoria: "cuñumbuque",
      imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQu4nXcIWP7EwUCc5iDq5iCxbebaU0uO3GrFw&s",
      ingredientes: [
        "1 trocito pequeño de ingüiri (jengibre amazónico) rallado",
        "1 taza de agua caliente",
        "Miel al gusto (opcional)"
      ],
      preparacion: "Agregar el ingüiri rallado al agua caliente. Dejar reposar 5 minutos. Endulzar con miel si se desea. También puede machacarse y mezclarse con miel directamente.",
      uso: "1 vez al día, preferentemente por la noche o cuando hay síntomas de resfrío.",
      recomendaciones: "Alivia el frío, ayuda a la garganta y las defensas. Aporta energía y mejora la circulación.",
      advertencias: "No exceder su uso diario. Evitar en personas con úlcera gástrica. Consultar en embarazo.",
      duracion: 3,
      tiempoRecomendado: 7,
      comentarios: []
    },
    {
      id: 2003,
      titulo: "Té de Chanca Piedra",
      categoria: "cuñumbuque",
      imagen: "https://www.elespectador.com/resizer/v2/PHVQISSUPFDCLDHTEWCIK43A4Y.jpg?auth=e0b74af8713eb55e2c9ff52ac83d9b237fed0a905c77b9b9e5a0950bee250c5f&width=920&height=613&smart=true&quality=60",
      ingredientes: [
        "1 cucharada de hojas o tallo de chanca piedra",
        "1 litro de agua"
      ],
      preparacion: "Hervir el litro de agua, agregar la planta y hervir 10 minutos. Colar. Tomar hasta 2 tazas repartidas en el día.",
      uso: "Consumir por máximo 5-7 días (no durante semanas continuas).",
      recomendaciones: "MUY usada para mantener la salud de los riñones y limpiar el cuerpo. Tomar pausas entre periodos de consumo.",
      advertencias: "No usar durante más de una semana seguida. Niños, embarazadas o personas con enfermedades renales consultar a un profesional.",
      duracion: 5,
      tiempoRecomendado: 7,
      comentarios: []
    },
    {
      id: 2004,
      titulo: "Infusión suave de Sacha Culantro",
      categoria: "cuñumbuque",
      imagen: "https://imgmedia.buenazo.pe/970x533/buenazo/original/2022/03/03/622129132b61d2649f3d5803.webp",
      ingredientes: [
        "5-7 hojas frescas de sacha culantro (o al gusto)",
        "1 taza de agua caliente"
      ],
      preparacion: "Agregar las hojas frescas al agua caliente y tapar. Reposar 5-7 minutos. Tomar tibio, especialmente después de comidas pesadas.",
      uso: "Solo después de comidas pesadas y máximo una vez al día.",
      recomendaciones: "Ayuda a la digestión, alivia inflamaciones y limpia el tracto digestivo de manera tradicional.",
      advertencias: "No consumir en exceso. Pacientes con alergias o problemas hepáticos consultar antes.",
      duracion: 3,
      tiempoRecomendado: 7,
      comentarios: []
    },
    {
      id: 2005,
      titulo: "Infusión de Hierba Luisa",
      categoria: "cuñumbuque",
      imagen: "https://tumercadoperu.com/wp-content/uploads/2020/08/hierba-luisa.png",
      ingredientes: [
        "Unas ramitas frescas de hierba luisa",
        "1 taza de agua"
      ],
      preparacion: "Hervir agua, agregar la hierba luisa, tapar y dejar reposar 7 minutos. Colar y tomar antes de dormir.",
      uso: "1 vez al día, preferentemente por la noche.",
      recomendaciones: "Muy útil para el estrés, relajar el cuerpo y mejorar el sueño.",
      advertencias: "No tomar en caso de hipotensión (presión baja). No exceder el consumo diario.",
      duracion: 5,
      tiempoRecomendado: 14,
      comentarios: []
    },
    {
      id: 2006,
      titulo: "Masato de Yuca",
      categoria: "cuñumbuque",
      imagen: "https://assets.atlasobscura.com/media/W1siZiIsInVwbG9hZHMvdGhpbmdfaW1hZ2VzLzljMzIwMGIzYzFlMjBlYWQ0MV9NYXNhdG9kZVl1Y2FfVG9ueUR1bm5lbGwuanBnIl0sWyJwIiwiY29udmVydCIsIiJdLFsicCIsImNvbnZlcnQiLCItcXVhbGl0eSA4MSAtYXV0by1vcmllbnQiXSxbInAiLCJ0aHVtYiIsIjc4MHg1MjAjIl1d/MasatodeYuca_TonyDunnell.jpg",
      ingredientes: [
        "1 kg de yuca fresca",
        "Agua (suficiente para triturar y fermentar)"
      ],
      preparacion: "Cocer la yuca pelada en agua hasta que esté muy suave. Machacar o moler la yuca hasta formar una pasta. Agregar agua hasta lograr una bebida espesa. Tapar y dejar fermentar entre 1 y 2 días en un lugar fresco. Servir natural.",
      uso: "1 vaso al día como fuente de energía. Muy apreciado en reuniones y trabajos.",
      recomendaciones: "Bebida ancestral, energética, ayuda a la digestión y es ideal para compartir.",
      advertencias: "Consumir fresco (no fermentar demasiado). Personas con fermentos/digestión sensible, usar con moderación.",
      duracion: 3,
      tiempoRecomendado: 7,
      comentarios: []
    },
    {
      id: 2007,
      titulo: "Chicha Casera de Maíz",
      categoria: "cuñumbuque",
      imagen: "https://i.pinimg.com/736x/4f/10/46/4f1046b9190c7ebbb86af9248ea6be95.jpg",
      ingredientes: [
        "1 kg de maíz amarillo/nativo",
        "Agua (para hervir y fermentar)"
      ],
      preparacion: "Hervir el maíz hasta estar tierno, molerlo o majarlo, añadir agua y dejar fermentar de 1 a 2 días según clima y gusto. Servir fría como refresco.",
      uso: "Ideal para refrescarse, dar energía natural y compartir en familia o comunidad.",
      recomendaciones: "Fuente tradicional de energía y buen acompañante en reuniones. Natural, sin químicos.",
      advertencias: "No consumir si huele ácido/agriado. Apto para niños pero siempre fresco.",
      duracion: 3,
      tiempoRecomendado: 7,
      comentarios: []
    },
    {
  id: 3001,
  titulo: "Refresco de Piña con Cáscara (digestivo)",
  categoria: "tarapoto",
  imagen: "https://www.cocina-cubana.com/base/stock/Recipe/jugo-de-pina/jugo-de-pina_web.jpg.webp",
  ingredientes: [
    "Cáscara bien lavada de 1 piña",
    "1 litro de agua",
    "Canela (opcional)"
  ],
  preparacion: "Lavar muy bien la cáscara de la piña. Hervir la cáscara en 1 litro de agua durante 10–15 minutos. Dejar reposar hasta que enfríe, colar y servir frío. Opcional: añadir una rama de canela mientras hierve para sabor.",
  uso: "Tomar frío como digestivo. Recomendado hasta 3 veces por semana.",
  recomendaciones: "Usar piña madura y lavar correctamente la cáscara. Puedes endulzar ligeramente con miel si lo deseas.",
  advertencias: "No tomar si tienes gastritis fuerte o sensibilidad gástrica. Consultar con médico en caso de duda.",
  duracion: 3,
  tiempoRecomendado: 7,
  comentarios: []
      },
 
{
  id: 3003,
  titulo: "Ensalada de Chonta",
  categoria: "tarapoto",
  imagen: "https://buenazo.cronosmedia.glr.pe/original/2022/06/07/629e9e114b9eb81b6563ac56.jpg",
  ingredientes: [
    "Chonta (palmito) fresca picada",
    "Jugo de limón",
    "Tomate picado",
    "Cebolla en pluma",
    "Sal al gusto"
  ],
  preparacion: "Picar la chonta finamente. Mezclar con tomate y cebolla. Aderezar con jugo de limón y sal al gusto. Servir inmediatamente para mantener frescura y textura.",
  uso: "Acompañamiento nutritivo; puede consumirse 1–2 veces por semana.",
  recomendaciones: "Usar chonta fresca y conservarla en frío. Añadir aguacate u otras verduras si se desea.",
  advertencias: "Asegurar la frescura de la chonta; evitar si hay sospecha de deterioro.",
  duracion: 1,
  tiempoRecomendado: 7,
  comentarios: []
},
{
  id: 3004,
  titulo: "Infusión de Matico",
  categoria: "tarapoto",
  imagen: "https://hausnusse.cl/cdn/shop/files/Matico_2.png?v=1733929532&width=1946",
  ingredientes: [
    "Hojas frescas de matico",
    "1 taza de agua"
  ],
  preparacion: "Hervir una taza de agua y añadir unas hojas de matico. Retirar del fuego, tapar y dejar reposar 5–10 minutos. Colar y tomar tibio o frío según preferencia.",
  uso: "Uso externo: agua hervida para lavar heridas (uso tópico). Uso interno: infusión suave para garganta o malestar, 1 vez al día por 3–5 días.",
  recomendaciones: "Preferir hojas frescas y preparar infusiones suaves. Para uso externo, emplear agua limpia y recipientes limpios.",
  advertencias: "No usar en heridas profundas o infectadas sin la supervisión de un profesional de salud. No exceder uso interno por más de los días recomendados.",
  duracion: 3,
  tiempoRecomendado: 5,
  comentarios: []
},
{
  id: 3005,
  titulo: "Sangre de Grado (uso tradicional)",
  categoria: "tarapoto",
  imagen: "https://c.files.bbci.co.uk/13E3F/production/_110317418_sangre.jpg",
  ingredientes: [
    "Gotas de sangre de grado (resina tradicional)",
    "Agua para diluir (si se ingiere en pequeña cantidad)"
  ],
  preparacion: "Para uso interno ocasional: diluir 1–2 gotas en un vaso de agua (uso esporádico). Para uso tópico: aplicar 1–2 gotas directamente sobre heridas leves o úlceras, según práctica tradicional.",
  uso: "Uso externo para acelerar cicatrización en heridas leves; uso interno ocasional, por periodos cortos (3–5 días).",
  recomendaciones: "Usar en bajas cantidades y solo por períodos cortos. Preferir productos de procedencia conocida.",
  advertencias: "No ingerir en grandes cantidades. Evitar uso prolongado. Consultar con profesional si hay dudas o condiciones de salud.",
  duracion: 5,
  tiempoRecomendado: 5,
  comentarios: []
},
{
  id: 3006,
  titulo: "Achiote (preparación para piel)",
  categoria: "tarapoto",
  imagen: "https://www.laanita.com/wp-content/uploads/2023/09/El-achiote-y-sus-usos-medicinales.png",
  ingredientes: [
    "Semillas de achiote",
    "Aceite vegetal (coco, almendras u oliva)"
  ],
  preparacion: "Machacar las semillas de achiote hasta obtener una pasta. Mezclar con aceite vegetal hasta integrar. Aplicar una capa ligera sobre la piel en la zona deseada.",
  uso: "Uso externo para irritaciones leves y protección natural; aplicar según necesidad.",
  recomendaciones: "Realizar una prueba en una pequeña zona antes de aplicar ampliamente. Usar aceite base de buena calidad.",
  advertencias: "Puede manchar ropa y piel temporalmente. Evitar en piel con heridas abiertas sin consulta médica.",
  duracion: 30,
  tiempoRecomendado: 14,
  comentarios: []
},
    {
    id: 36,
    titulo: "Mascarilla de Aguaje",
    categoria: "mascarillas",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT2yxkr7zyWSGqatp53n61b4hOxqWiQ30fKw&s",
    ingredientes: ["2 cucharadas de pulpa de aguaje", "1 cucharadita de miel"],
    preparacion: "Mezclar la pulpa de aguaje con la miel hasta obtener una pasta homogénea. Aplicar sobre el rostro limpio 15 minutos. Enjuagar con agua tibia.",
    uso: "1–2 veces por semana",
    recomendaciones: "Ideal para pieles que necesitan nutrición y elasticidad; puedes aplicar una mascarilla de mantenimiento cada semana.",
    advertencias: "Puede manchar ligeramente; hacer prueba en pequeña zona si piel clara o sensible.",
    duracion: 7,
    tiempoRecomendado: 21,
    comentarios: []
  },
  {
    id: 37,
    titulo: "Mascarilla de Camu Camu",
    categoria: "mascarillas",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx7rlGXpT04vDD3BhG9ZbiLAXfTguNBdk93Q&s",
    ingredientes: ["1 cucharada de pulpa de camu camu", "2 cucharadas de yogur natural"],
    preparacion: "Mezclar la pulpa con el yogur hasta obtener pasta. Aplicar en rostro 10 minutos. Enjuagar con agua fresca.",
    uso: "1 vez por semana",
    recomendaciones: "Ideal para iluminar y aportar vitamina C; combinar con protector solar durante el día.",
    advertencias: "Puede arder si hay heridas o microcortes en la piel; evitar uso sobre piel lesionada.",
    duracion: 3,
    tiempoRecomendado: 14,
    comentarios: []
  },
  {
    id: 38,
    titulo: "Tónico de Hoja de Guayaba",
    categoria: "piel",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQbaqsTtE9kGVmAcrfoJP2Idq6pLw4VuP2eDw&s",
    ingredientes: ["10 hojas de guayaba", "1 taza de agua", "1 cucharadita de vinagre de manzana (opcional)"],
    preparacion: "Hervir las hojas en agua por 10 minutos. Dejar enfriar, colar y agregar vinagre si se desea. Aplicar con algodón sobre la piel limpia.",
    uso: "3 veces por semana",
    recomendaciones: "Útil para piel con granitos o piel grasa; usar por la noche para mejores resultados.",
    advertencias: "No usar si hay alergia a la planta; hacer prueba en pequeña zona.",
    duracion: 5,
    tiempoRecomendado: 21,
    comentarios: []
  },
  {
    id: 39,
    titulo: "Mascarilla Capilar de Sacha Inchi",
    categoria: "cabello",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0JBGSFTAzFZ8WecZ0VcJmtPv04x0KN4WWyQ&s",
    ingredientes: ["1 cucharada de aceite de sacha inchi", "1 cucharada de aceite de oliva (opcional)"],
    preparacion: "Aplicar aceite en las puntas y zonas secas del cabello, dejar 20 minutos y enjuagar con tu shampoo habitual.",
    uso: "1 vez por semana",
    recomendaciones: "Ideal para cabellos muy secos; calentar ligeramente el aceite antes de aplicar para mejor penetración.",
    advertencias: "No aplicar en exceso en la raíz si tienes cuero cabelludo graso.",
    duracion: 30,
    tiempoRecomendado: 30,
    comentarios: []
  },
  {
    id: 40,
    titulo: "Exfoliante de Harina de Arroz",
    categoria: "piel",
    imagen: "https://cdn0.recetasgratis.net/es/posts/8/2/7/harina_de_arroz_casera_73728_600.jpg",
    ingredientes: ["2 cucharadas de harina de arroz", "agua o agua de rosas (cantidad necesaria)"],
    preparacion: "Mezclar harina con agua hasta obtener una pasta espesa. Masajear suavemente sobre piel húmeda durante 2 minutos y enjuagar.",
    uso: "1 vez por semana",
    recomendaciones: "Exfoliación suave ideal para piel sensible; usar con movimientos circulares y moderados.",
    advertencias: "No frotar fuerte para evitar irritación.",
    duracion: 30,
    tiempoRecomendado: 21,
    comentarios: []
  },
  {
    id: 41,
    titulo: "Gel de Yuca para Cabello",
    categoria: "cabello",
    imagen: "https://i.ytimg.com/vi/Yg3bwGgysu8/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAGBOLUlPuupcsYJy4-b1wqDBvP2Q",
    ingredientes: ["1 taza de yuca cocida", "agua suficiente para obtener gel espeso"],
    preparacion: "Hervir yuca hasta que esté muy blanda, triturar y colar el agua espesa resultante; usar como gel para peinar o aplicar en puntas.",
    uso: "2 veces por semana",
    recomendaciones: "Refrigerar hasta 3 días; usar como fijador natural para rizos y definición.",
    advertencias: "Guardar refrigerado y desechar si huele agrio; no conviene en personas que reaccionan a almidones fermentados.",
    duracion: 3,
    tiempoRecomendado: 14,
    comentarios: []
  },
  {
    id: 42,
    titulo: "Mascarilla de Papaya Verde",
    categoria: "mascarillas",
    imagen: "https://mejorconsalud.as.com/wp-content/uploads/2015/03/papaya-verde-fruta.jpg?auto=format%2Ccompress&quality=75&width=1920&height=1080&fit=cover&gravity=center&sharp=true&progressive=true",
    ingredientes: ["1/2 taza de papaya verde triturada"],
    preparacion: "Triturar papaya verde hasta obtener puré. Aplicar en rostro 10 minutos y enjuagar con agua tibia.",
    uso: "1 vez por semana",
    recomendaciones: "Excelente como exfoliante enzimático natural; combinar con hidratante después.",
    advertencias: "Sensibilidad al sol después de uso (evitar exposición directa), no usar sobre piel lesionada.",
    duracion: 2,
    tiempoRecomendado: 14,
    comentarios: []
  },
  {
    id: 43,
    titulo: "Crema de Copoazú Casera",
    categoria: "manos",
    imagen: "https://comidaperuanaweb.org/wp-content/uploads/2019/02/Crema-de-Copoazu%CC%81-1-1.jpg",
    ingredientes: ["2 cucharadas de manteca de copoazú", "1 cucharada de aceite vegetal (coco/almendras)"],
    preparacion: "Derretir manteca, mezclar con aceite, verter en frasco y dejar enfriar. Aplicar en manos o cuerpo según necesidad.",
    uso: "Uso diario moderado",
    recomendaciones: "Ideal para piel muy seca o agrietada. Masajear hasta absorción.",
    advertencias: "Puede sentirse pesada en piel grasa; hacer prueba en pequeña zona.",
    duracion: 60,
    tiempoRecomendado: 60,
    comentarios: []
  },
  {
    id: 44,
    titulo: "Tónico de Matico",
    categoria: "bienestar",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ34_rxKwvA1T-gb0LrN2Q3gUpziDny2mVX4w&s",
    ingredientes: ["Hojas de matico", "1 taza de agua"],
    preparacion: "Hervir hojas 5–10 minutos, colar y enfriar. Aplicar con algodón externamente para calmar piel o usar como infusión suave para garganta.",
    uso: "3–5 días",
    recomendaciones: "Uso tópico para heridas leves (limpias) y como infusión suave para molestias de garganta.",
    advertencias: "No aplicar en heridas abiertas profundas; consultar profesional en caso de infección.",
    duracion: 3,
    tiempoRecomendado: 5,
    comentarios: []
  },
  {
    id: 45,
    titulo: "Mascarilla de Plátano Verde",
    categoria: "mascarillas",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx7e5LvfvozbaNyaYKN-qWfvo3Ws_X92xT4A&s",
    ingredientes: ["1 plátano verde triturado"],
    preparacion: "Triturar plátano verde hasta puré. Aplicar 15 minutos y enjuagar.",
    uso: "1 vez por semana",
    recomendaciones: "Buena para controlar brillo y grasa; combinar con arcilla si se desea efecto astringente.",
    advertencias: "Puede resecar si se usa en exceso; hidratar después.",
    duracion: 3,
    tiempoRecomendado: 21,
    comentarios: []
  },

  /* Nutrición San Martín 46-50 */
  {
    id: 46,
    titulo: "Ensalada de Cocona y Tomate",
    categoria: "nutricion",
    imagen: "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
    ingredientes: ["Cocona picada", "Tomate picado", "Jugo de limón", "Sal al gusto"],
    preparacion: "Mezclar cocona y tomate, aderezar con limón y sal. Servir fresca.",
    uso: "2 veces por semana",
    recomendaciones: "Excelente digestiva y refrescante; consumir con moderación si hay acidez estomacal.",
    advertencias: "Evitar en gastritis fuerte o úlceras activas.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 47,
    titulo: "Sudado de Doncella",
    categoria: "nutricion",
    imagen: "https://origin.cronosmedia.glr.pe/large/2021/03/18/lg_605360564332ac2dfc54e0cb.jpg",
    ingredientes: ["Pescado fresco", "Culantro", "Cebolla", "Jugo de limón", "Sal"],
    preparacion: "Cocer pescado con cebolla y culantro 15 minutos en olla con poca agua y jugo de limón. Servir caliente.",
    uso: "1–2 veces por semana",
    recomendaciones: "Usar pescado fresco; acompañar con yuca o arroz.",
    advertencias: "Verificar frescura y cocción para evitar riesgos alimentarios.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 48,
    titulo: "Sopa de Chonta",
    categoria: "nutricion",
    imagen: "https://www.natusal.com.co/wp-content/uploads/2020/07/crema-de-chontaduro-min-640x800.jpg",
    ingredientes: ["Chonta (palmito) picado", "Verduras variadas", "Agua", "Sal"],
    preparacion: "Hervir chonta y verduras hasta que estén tiernas. Salar al gusto y servir caliente.",
    uso: "1 vez por semana",
    recomendaciones: "Fuente de fibra y vitaminas; ideal como acompañamiento ligero.",
    advertencias: "Cocinar bien la chonta antes de consumir.",
    duracion: 2,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 49,
    titulo: "Puré de Plátano Verde Amazónico",
    categoria: "nutricion",
    imagen: "https://www.cocinavital.mx/wp-content/uploads/2017/08/pure-platano-macho.jpg",
    ingredientes: ["Plátano verde sancocho", "Poco aceite", "Sal al gusto"],
    preparacion: "Sancochar plátano verde, machacar con poco aceite y sal. Servir como acompañamiento.",
    uso: "Moderado",
    recomendaciones: "Aporta energía; ideal como reemplazo a carbohidratos procesados.",
    advertencias: "Controlar porciones en personas con diabetes.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 50,
    titulo: "Jugo de Carambola",
    categoria: "nutricion",
    imagen: "https://cloudfront-us-east-1.images.arcpublishing.com/infobae/PEILBVOCBZHYLESGNBZG3V7HA4.jpg",
    ingredientes: ["Carambola (fruta)", "Agua", "Miel o endulzante (opcional)"],
    preparacion: "Licuar carambola con agua; colar si se desea y endulzar ligeramente. Servir frío.",
    uso: "2 veces por semana",
    recomendaciones: "Rico en vitamina C; consumir fresco.",
    advertencias: "Contraindicado en enfermedades renales (consultar profesional).",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },

  /* Plantas medicinales 51-55 */
  {
    id: 51,
    titulo: "Infusión de Guayusa",
    categoria: "bienestar",
    imagen: "https://www.latintrails.com/wp-content/uploads/2021/09/Guayusa.jpg",
    ingredientes: ["5 hojas de guayusa", "1 taza de agua"],
    preparacion: "Agregar hojas a agua caliente, reposar 5 minutos y colar. Tomar en las mañanas.",
    uso: "Mañanas, máximo 5 días seguidos",
    recomendaciones: "Aporta energía; evitar en la noche si eres sensible a estimulantes.",
    advertencias: "Efecto estimulante, no exceder la frecuencia.",
    duracion: 3,
    tiempoRecomendado: 5,
    comentarios: []
  },
  {
    id: 53,
    titulo: "Baño de Hojas de Naranja",
    categoria: "bienestar",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaW4RvjKtU0hfro7GvZ_NnukhdNmYBkhSXFw&s",
    ingredientes: ["Hojas de naranja", "Agua para baño"],
    preparacion: "Hervir hojas y añadir a la bañera; disfrutar baño relajante.",
    uso: "Según necesidad",
    recomendaciones: "Relajante y aromático; ideal para baños de inmersión.",
    advertencias: "No ingerir; evitar contacto con ojos.",
    duracion: 1,
    tiempoRecomendado: 14,
    comentarios: []
  },
  {
    id: 54,
    titulo: "Infusión de Toronjil Amazónico",
    categoria: "bienestar",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKr8DHK-14GtZPczfrAKhPf30g4LktIzgM1A&s",
    ingredientes: ["Hojas de toronjil", "1 taza de agua"],
    preparacion: "Preparar infusión y tomar 1 taza antes de dormir.",
    uso: "1 taza antes de dormir por 5 días",
    recomendaciones: "Útil para nervios y sueño; no exceder la duración.",
    advertencias: "Puede causar somnolencia; no conducir después de consumir.",
    duracion: 5,
    tiempoRecomendado: 5,
    comentarios: []
  },
  {
    id: 55,
    titulo: "Jarabe Casero de Piña y Miel",
    categoria: "bienestar",
    imagen: "https://mejorconsalud.as.com/wp-content/uploads/2016/01/jugo-pi%C3%B1a.jpg",
    ingredientes: ["Piña (rodajas)", "Miel al gusto"],
    preparacion: "Hervir piña, colar el líquido y mezclar con miel al enfriar. Tomar 1 cucharada para tos leve.",
    uso: "3–4 días",
    recomendaciones: "Útil en tos seca; mantener en frasco limpio refrigerado.",
    advertencias: "No administrar a bebés menores sin consejo médico; evitar si hay alergia a la miel.",
    duracion: 4,
    tiempoRecomendado: 5,
    comentarios: []
  },

  /* 56 - 85: otras entradas regionales (resumidas y con campos básicos) */
  {
    id: 56,
    titulo: "Ensalada de Pepino Regional",
    categoria: "nutricion",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3APYEO8lIbjDq1dMyq4BTLzQTME29HPWXRw&s",
    ingredientes: ["Pepino", "Limón", "Sal", "Hierbas opcionales"],
    preparacion: "Lavar y cortar pepino, mezclar con limón y sal. Servir fresco.",
    uso: "2 veces por semana",
    recomendaciones: "Lavar bien; refrescante y ligera.",
    advertencias: "Evitar si hay problemas estomacales agudos.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 57,
    titulo: "Bebida de Maracuyá Natural",
    categoria: "nutricion",
    imagen: "https://89acebichados.pe/55-large_default/1l-refresco-de-maracuya.jpg",
    ingredientes: ["Pulpa de maracuyá", "Agua", "Endulzante opcional"],
    preparacion: "Licuar pulpa con agua y colar. Endulzar al gusto.",
    uso: "3 veces por semana",
    recomendaciones: "Fuente de vitamina C; consumir fresco.",
    advertencias: "Evitar exceso en gastritis.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 58,
    titulo: "Sopa de Yuca con Verduras",
    categoria: "nutricion",
    imagen: "https://www.cocina-cubana.com/base/stock/Recipe/sopa-de-yuca/sopa-de-yuca_web.jpg",
    ingredientes: ["Yuca", "Verduras variadas", "Caldo o agua"],
    preparacion: "Cocer yuca y verduras hasta tiernas; servir caliente.",
    uso: "1–2 veces por semana",
    recomendaciones: "Plato energético y reconfortante.",
    advertencias: "Cocinar bien la yuca.",
    duracion: 2,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 59,
    titulo: "Mascarilla de Tomate Amazónico",
    categoria: "mascarillas",
    imagen: "https://media.glamour.mx/photos/650940bdbc78774067cbf6cc/16:9/w_2560%2Cc_limit/tomate-para-blanquear-la-piel.jpg",
    ingredientes: ["Tomate maduro triturado"],
    preparacion: "Aplicar puré de tomate 10 minutos, enjuagar.",
    uso: "1 vez por semana",
    recomendaciones: "Buena para piel grasa; combinar con hidratante.",
    advertencias: "Puede arder en piel irritada.",
    duracion: 2,
    tiempoRecomendado: 14,
    comentarios: []
  },
  {
    id: 60,
    titulo: "Aceite de Coco Local para Cabello",
    categoria: "cabello",
    imagen: "https://image.tuasaude.com/media/article/qw/90/como-usar-o-oleo-de-coco_15528.jpg?width=686&height=487",
    ingredientes: ["Aceite de coco puro"],
    preparacion: "Aplicar aceite en puntas o como tratamiento caliente 1 vez por semana.",
    uso: "1 vez por semana",
    recomendaciones: "Excelente para hidratación profunda.",
    advertencias: "No usar en raíz grasa.",
    duracion: 365,
    tiempoRecomendado: 30,
    comentarios: []
  },
  
  {
    id: 62,
    titulo: "Jugo de Piña con Hierbabuena",
    categoria: "nutricion",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbziuABmnuqbJ7O7aiPiFACR__w-X5SkD5ZQ&s",
    ingredientes: ["Piña", "Hojas de hierbabuena", "Agua"],
    preparacion: "Licuar y colar; servir frío.",
    uso: "2 veces por semana",
    recomendaciones: "Refrescante y digestivo.",
    advertencias: "Evitar exceso en gastritis.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 63,
    titulo: "Infusión de Hoja de Palta",
    categoria: "bienestar",
    imagen: "https://primicia.com.ve/wp-content/uploads/2022/07/hoja-de-aguacate.jpg",
    ingredientes: ["Hojas de palta", "Agua"],
    preparacion: "Hervir hojas unos minutos y tomar como infusión suave.",
    uso: "3 días máximo",
    recomendaciones: "Usar en infusiones suaves por corto tiempo.",
    advertencias: "Moderación recomendada; consultar en embarazo.",
    duracion: 3,
    tiempoRecomendado: 5,
    comentarios: []
  },
  {
    id: 64,
    titulo: "Mascarilla de Sandía",
    categoria: "mascarillas",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlxYmM_4r_DiygFAiwR-9vVk_ExmBkbspxdQ&s",
    ingredientes: ["Pulpa de sandía triturada"],
    preparacion: "Aplicar 10 minutos y enjuagar con agua fresca.",
    uso: "1 vez por semana",
    recomendaciones: "Refresca y aporta hidratación.",
    advertencias: "No usar en piel con heridas abiertas.",
    duracion: 1,
    tiempoRecomendado: 14,
    comentarios: []
  },
  {
    id: 65,
    titulo: "Crema de Sábila Natural",
    categoria: "manos",
    imagen: "https://escuelafarmacia.com/wp-content/uploads/An%CC%83adir-un-subti%CC%81tulo.jpg",
    ingredientes: ["Gel de sábila (aloe vera)", "1 cucharadita de aceite de coco"],
    preparacion: "Mezclar y aplicar localmente para hidratación.",
    uso: "Uso externo moderado",
    recomendaciones: "Buena para piel irritada y quemaduras leves.",
    advertencias: "Evitar en heridas abiertas profundas.",
    duracion: 7,
    tiempoRecomendado: 14,
    comentarios: []
  },
  {
    id: 66,
    titulo: "Ensalada de Palmito",
    categoria: "nutricion",
    imagen: "https://comedera.com/wp-content/uploads/sites/9/2023/03/Ensalada-de-palmito-shutterstock_44978278.jpg",
    ingredientes: ["Palmito (chonta) picado", "Verduras", "Jugo de limón", "Sal"],
    preparacion: "Mezclar ingredientes y aderezar; servir fresco.",
    uso: "1–2 veces por semana",
    recomendaciones: "Fuente de fibra; ideal como acompañamiento.",
    advertencias: "Asegurarse frescura.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 67,
    titulo: "Batido de Papaya con Avena",
    categoria: "nutricion",
    imagen: "https://7diasdesabor.com/wp-content/uploads/2023/01/batida-de-papaya-y-avena-web.jpg",
    ingredientes: ["Papaya", "Avena", "Leche o agua", "Miel opcional"],
    preparacion: "Licuar todo hasta obtener consistencia homogénea; servir.",
    uso: "3 veces por semana",
    recomendaciones: "Buen desayuno o snack nutritivo.",
    advertencias: "Controlar porciones en diabetes.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 68,
    titulo: "Infusión de Romero Amazónico",
    categoria: "bienestar",
    imagen: "https://cloudfront-us-east-1.images.arcpublishing.com/infobae/NMZWOLUFAJBJXJ5RFIWDOHFPHU.jpg",
    ingredientes: ["Hojas de romero", "Agua"],
    preparacion: "Hervir hojas y reposar 5–7 minutos; colar y tomar.",
    uso: "5 días máximo",
    recomendaciones: "Se dice que ayuda circulación; usar con moderación.",
    advertencias: "Consultar si hay problemas de presión sanguínea.",
    duracion: 5,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 69,
    titulo: "Baño de Ruda (tradicional externo)",
    categoria: "bienestar",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYMMBA8UIOyKjIlmfy0GGW6E0ZoilpPm3eGg&s",
    ingredientes: ["Hojas de ruda", "Agua para baño"],
    preparacion: "Hervir hojas y añadir al agua del baño para uso externo.",
    uso: "Según práctica cultural",
    recomendaciones: "Uso tradicional; respetar costumbres locales.",
    advertencias: "No ingerir; evitar en embarazo y piel sensible.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 70,
    titulo: "Mascarilla de Cacao en Polvo",
    categoria: "mascarillas",
    imagen: "https://thumbs.dreamstime.com/b/polvo-de-cacao-y-mascarilla-chocolate-oscuro-corporal-en-un-bol-tratamiento-belleza-casero-receta-spa-vista-superior-espacio-copia-234409404.jpg",
    ingredientes: ["1 cucharada de cacao en polvo", "1 cucharada de yogur o miel"],
    preparacion: "Mezclar y aplicar 10 minutos; enjuagar.",
    uso: "1 vez por semana",
    recomendaciones: "Antioxidante; aporta brillo.",
    advertencias: "Puede manchar; evitar ojos.",
    duracion: 30,
    tiempoRecomendado: 21,
    comentarios: []
  },
  {
    id: 72,
    titulo: "Bebida de Camote Amazónico",
    categoria: "nutricion",
    imagen: "https://i.ytimg.com/vi/ehH65GRUe60/sddefault.jpg",
    ingredientes: ["Camote cocido", "Agua", "Canela opcional"],
    preparacion: "Licuar camote cocido con agua y colar; calentar o servir frío.",
    uso: "Moderado",
    recomendaciones: "Fuente de energía y carbohidratos complejos.",
    advertencias: "Controlar porciones en diabetes.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 73,
    titulo: "Infusión de Hoja de Mango",
    categoria: "bienestar",
    imagen: "https://mejorconsalud.as.com/wp-content/uploads/2020/08/fruto-mango-planta.jpg?auto=format%2Ccompress&quality=75&width=1920&height=1080&fit=cover&gravity=center&sharp=true&progressive=true",
    ingredientes: ["Hojas de mango", "Agua"],
    preparacion: "Hervir hojas y reposar 5–7 minutos; colar y tomar.",
    uso: "3 días máximo",
    recomendaciones: "Uso tradicional para digestión suave.",
    advertencias: "Consultar si se toman medicamentos.",
    duracion: 3,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 74,
    titulo: "Mascarilla de Pepino y Sábila",
    categoria: "mascarillas",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqv8ZGHhbLsapWVx4vKT_1ENVjyuxp9gEMtw&s",
    ingredientes: ["Pepino triturado", "Gel de sábila"],
    preparacion: "Mezclar y aplicar 10–15 minutos; enjuagar.",
    uso: "1 vez por semana",
    recomendaciones: "Muy calmante para piel sensible y enrojecida.",
    advertencias: "Evitar sobre heridas abiertas.",
    duracion: 3,
    tiempoRecomendado: 21,
    comentarios: []
  },
  {
    id: 76,
    titulo: "Sopa de Verduras Amazónicas",
    categoria: "nutricion",
    imagen: "https://www.ajinomoto.com.pe:8085/img/receta/7.-Sopa-de-pollo-con-verduras-2.jpg",
    ingredientes: ["Verduras locales variadas", "Caldo", "Especias al gusto"],
    preparacion: "Cocer verduras hasta tiernas y servir caliente.",
    uso: "2 veces por semana",
    recomendaciones: "Plato nutritivo y ligero.",
    advertencias: "Asegurar higiene al cocinar.",
    duracion: 2,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 77,
    titulo: "Jugo Natural de Aguaymanto",
    categoria: "nutricion",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnU1VGpJuDYJo20PCcigKNRFQL0Qfep8oPag&s",
    ingredientes: ["Aguaymanto", "Agua", "Miel opcional"],
    preparacion: "Licuar y colar; servir frío.",
    uso: "2–3 veces por semana",
    recomendaciones: "Antioxidante natural; consumir fresco.",
    advertencias: "Moderación en diabetes.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 78,
    titulo: "Mascarilla de Harina de Maíz",
    categoria: "mascarillas",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-_N2t7XT99OzXPM255LAcuqYWof7h77tAnw&s",
    ingredientes: ["Harina de maíz", "Agua o leche para la pasta"],
    preparacion: "Formar pasta y aplicar 10 minutos; masajear suavemente y enjuagar.",
    uso: "1 vez por semana",
    recomendaciones: "Suaviza la piel y aporta textura.",
    advertencias: "No frotar fuerte.",
    duracion: 30,
    tiempoRecomendado: 21,
    comentarios: []
  },
  {
    id: 80,
    titulo: "Bebida de Cacao con Canela",
    categoria: "nutricion",
    imagen: "https://dressingfood.es/wp-content/uploads/NATA.-INGREDIENTE-CHOCOLATE-AL-RON-Y-CANELA-JPG-WEB.jpg",
    ingredientes: ["Cacao en polvo", "Agua o leche", "Canela al gusto", "Endulzante opcional"],
    preparacion: "Mezclar y calentar; servir.",
    uso: "Moderado",
    recomendaciones: "Bebida energética y reconfortante.",
    advertencias: "No exceder si sensible a estimulantes.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 81,
    titulo: "Compresa de Hoja de Guayaba",
    categoria: "bienestar",
    imagen: "https://www.prensalibre.com/wp-content/uploads/2023/08/Para-que-sirve-las-hojas-de-guayaba-beneficios-1.jpeg?quality=52",
    ingredientes: ["Hojas de guayaba", "Agua caliente"],
    preparacion: "Hervir hojas, colar y usar la compresa tibia sobre zona afectada.",
    uso: "3 días máximo",
    recomendaciones: "Alivio tópico para irritaciones leves.",
    advertencias: "No usar sobre heridas abiertas graves.",
    duracion: 1,
    tiempoRecomendado: 3,
    comentarios: []
  },
  {
    id: 82,
    titulo: "Puré de Yuca con Verduras",
    categoria: "nutricion",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1HLFV5q013m9AIkM480yyq0QneGc5rvd4Ng&s",
    ingredientes: ["Yuca cocida", "Verduras cocidas", "Poco aceite o manteca"],
    preparacion: "Machacar yuca y mezclar con verduras cocidas; ajustar textura con caldo.",
    uso: "1–2 veces por semana",
    recomendaciones: "Buena guarnición energética.",
    advertencias: "Controlar porciones en dietas especiales.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 83,
    titulo: "Mascarilla de Plátano y Miel",
    categoria: "mascarillas",
    imagen: "https://i.pinimg.com/736x/f6/bd/45/f6bd454792b8a2aaf6d7f7351c4b90e4.jpg",
    ingredientes: ["1 plátano maduro", "1 cucharada de miel"],
    preparacion: "Machacar plátano, mezclar con miel y aplicar 15 minutos; enjuagar.",
    uso: "1 vez por semana",
    recomendaciones: "Hidratante para cabello o como mascarilla facial nutritiva.",
    advertencias: "Puede atraer insectos si deja residuos; enjuagar bien.",
    duracion: 3,
    tiempoRecomendado: 21,
    comentarios: []
  },

{
  id: 84,
  titulo: "Infusión de Hoja de Guayaba (relajante suave)",
  categoria: "relajacion",
  imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAR61S7N8m6Un1Ls5N1aCHRJamwBlkdTeo1Q&s",
  ingredientes: ["4 hojas de guayaba", "1 taza de agua"],
  preparacion: "1. Hervir el agua. 2. Agregar hojas. 3. Tapar 5 minutos y colar. 4. Servir tibio.",
  uso: "Después de comidas o en la tarde.",
  recomendaciones: "Calma nervios leves y ayuda a la digestión (estrés digestivo). Ideal para después de comer.",
  advertencias: "No tomar en exceso (puede estreñir). Uso máximo 5 días seguidos.",
  duracion: 5,
  tiempoRecomendado: 5,
  comentarios: []
},

{
  id: 85,
  titulo: "Bebida tibia de Plátano Maduro",
  categoria: "relajacion",
  imagen: "https://media.c5n.com/p/870dda332cd381c5718321a43958335d/adjuntos/326/imagenes/000/291/0000291482/1200x675/smart/vino-platano.png",
  ingredientes: ["1 plátano maduro", "1 taza de agua", "Canela (opcional)"],
  preparacion: "1. Hervir el plátano en trozos. 2. Licuar con el agua. 3. Colar si lo deseas. 4. Servir caliente.",
  uso: "Tomar en la noche, 3 veces por semana.",
  recomendaciones: "Relaja el cuerpo y ayuda a dormir gracias al potasio y triptófano. Rico en minerales relajantes.",
  advertencias: "No agregar mucho azúcar. Evitar si tienes alergia al plátano.",
  duracion: 7,
  tiempoRecomendado: 21,
  comentarios: []
},

{
  id: 86,
  titulo: "Infusión de Hoja de Limón",
  categoria: "relajacion",
  imagen: "https://cloudfront-us-east-1.images.arcpublishing.com/elcronista/LLN23OY7AZFQXAIFRLKHDXHJ2A.jpg",
  ingredientes: ["5 hojas de limón", "1 taza de agua caliente"],
  preparacion: "1. Hervir agua. 2. Agregar hojas de limón. 3. Tapar 5–7 minutos. 4. Colar y servir.",
  uso: "En la noche antes de dormir.",
  recomendaciones: "Reduce ansiedad y tensión mental. Propiedades relajantes naturales.",
  advertencias: "Puede causar sueño. Usar máximo 5 días seguidos. No en embarazo sin consultar.",
  duracion: 5,
  tiempoRecomendado: 5,
  comentarios: []
},


{
  id: 88,
  titulo: "Bebida de Piña con Clavo y Canela",
  categoria: "relajacion",
  imagen: "https://buenazo.cronosmedia.glr.pe/original/2020/10/22/5f9222431972f777f313035c.jpg",
  ingredientes: ["Cáscara de piña", "1 clavo", "1 rama de canela", "1 litro de agua"],
  preparacion: "1. Lavar bien la cáscara de piña. 2. Hervir agua con cáscara, clavo y canela 15 minutos. 3. Colar. 4. Servir tibio.",
  uso: "Tomar tibio en la tarde, 3–4 veces por semana.",
  recomendaciones: "Relajante digestivo y antiinflamatorio. Mejora el tránsito intestinal y reduce estrés.",
  advertencias: "No en gastritis fuerte o sensibilidad estomacal. Usar piña madura.",
  duracion: 3,
  tiempoRecomendado: 14,
  comentarios: []
},

{
  id: 90,
  titulo: "Baño de Vapor con Eucalipto y Hierbas Amazónicas",
  categoria: "relajacion",
  imagen: "https://m.media-amazon.com/images/I/41Q8L9L5okL._AC_UF1000,1000_QL80_.jpg",
  ingredientes: ["Hojas de eucalipto", "Agua caliente", "Hojas amazónicas (opcional)"],
  preparacion: "1. Hervir hojas de eucalipto en agua. 2. Verter en recipiente. 3. Colocarse cerca (cuidado con el calor). 4. Inhalar vapor 5–10 minutos.",
  uso: "Antes de dormir, 2–3 días seguidos.",
  recomendaciones: "Relaja cuerpo, despeja mente y mejora respiración. Ideal para estrés antes de dormir.",
  advertencias: "No acercarse demasiado (evitar quemaduras). No usar en niños pequeños sin supervisión.",
  duracion: 3,
  tiempoRecomendado: 7,
  comentarios: []
},

{
  id: 91,
  titulo: "Bebida de Avena con Canela (estilo amazónico)",
  categoria: "relajacion",
  imagen: "https://yayaya.com.ec/wp-content/uploads/2021/10/batido-cremoso-de-avena.jpg",
  ingredientes: ["1/2 taza de avena", "1 taza de agua", "1 rama de canela", "Miel (opcional)"],
  preparacion: "1. Hervir agua. 2. Agregar avena y canela. 3. Cocinar 10 minutos removiendo. 4. Colar ligeramente o servir espeso.",
  uso: "En la noche, 3–5 veces por semana.",
  recomendaciones: "Relaja y mejora sueño. Rica en fibra y minerales calmantes. Tradicional amazónica.",
  advertencias: "No muy espeso para facilitar digestión. Evitar si eres celíaco (usar avena sin gluten).",
  duracion: 7,
  tiempoRecomendado: 21,
  comentarios: []
},

{
  id: 92,
  titulo: "Masaje con Aceite de Sacha Inchi tibio",
  categoria: "relajacion",
  imagen: "https://campograndeperu.com/wp-content/uploads/2024/03/beneficios-del-aceite-de-sacha-inchi-para-la-piel-muestra.jpg",
  ingredientes: ["Aceite de sacha inchi puro"],
  preparacion: "1. Calentar aceite ligeramente (no muy caliente). 2. Aplicar en cuello y hombros. 3. Masajear suavemente 10–15 minutos.",
  uso: "Masajes 2–3 veces por semana.",
  recomendaciones: "Relaja músculos y estrés físico. Rico en ácidos grasos omega. Excelente para tensión de cuello.",
  advertencias: "No aplicar en heridas abiertas. Verificar temperatura. No usar si alergia a frutos secos.",
  duracion: 60,
  tiempoRecomendado: 30,
  comentarios: []
},

{
  id: 93,
  titulo: "Infusión de Flor de Jamaica (refrescante relajante)",
  categoria: "relajacion",
  imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmp9WB6EOgdnCV-VSXh6PkHSPMRJA_Nf1DGA&s",
  ingredientes: ["Flores de jamaica secas", "1 taza de agua"],
  preparacion: "1. Hervir agua. 2. Agregar flores. 3. Hervir 10 minutos. 4. Colar y servir fría o tibia.",
  uso: "Fría o tibia, 3 veces por semana.",
  recomendaciones: "Reduce estrés y presión leve. Antioxidante natural. Refrescante en clima cálido.",
  advertencias: "Puede bajar presión arterial. Evitar si tomas antihipertensivos sin consultar médico.",
  duracion: 7,
  tiempoRecomendado: 21,
  comentarios: []
},

  {
    id: 96,
    titulo: "Bebida Refrescante de Tamarindo",
    categoria: "nutricion",
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEzX4oNiaq_CGpGOYkTRX0QK-_qT7j6T8Gmg&s",
    ingredientes: ["Pulpa de tamarindo", "Agua", "Endulzante opcional"],
    preparacion: "Licuar pulpa con agua y colar. Servir frío.",
    uso: "Moderado",
    recomendaciones: "Refrescante, ideal en climas cálidos.",
    advertencias: "Evitar exceso si hay sensibilidad estomacal.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
  {
    id: 97,
    titulo: "Ensalada de Carambola",
    categoria: "nutricion",
    imagen: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiDK40HAQahVGdaMs1KZLMPC_Ao4yEc-lGW9vKrag5x7TXJXLOga8q3f5Rm2cgJZZ4iRahmooHRLZvC7HkDSxXocfnLHN6dcCTEtYTJnaxE-GleFvjvy0xD7KgGtKd0zZM2DbhF25lN56s/s1600/ensalada-de-jamon-y-carambola-04b.jpg",
    ingredientes: ["Carambola fresca", "Hojas verdes", "Jugo de limón", "Sal"],
    preparacion: "Cortar carambola y mezclar con hojas y aderezo de limón.",
    uso: "Como ensalada ocasional",
    recomendaciones: "Buena fuente de vitamina C; servir fresca.",
    advertencias: "No consumir en problemas renales; consultar profesional.",
    duracion: 1,
    tiempoRecomendado: 7,
    comentarios: []
  },
    // === RECETAS PARA BAJAR DE PESO Y CUIDADO DEL COLESTEROL (San Martín - Control de Peso)
// ID: 5001–5017 (15 nuevas + 2 bonus)
// Categoría: "peso"

{
  id: 5001,
  titulo: "Agua de Piña con Hierbas (quema grasa natural)",
  categoria: "peso",
  imagen: "https://image.tuasaude.com/media/article/qu/ty/agua-de-pina_49273.jpg",
  ingredientes: ["Cáscara de piña bien lavada", "Hierbas aromáticas (hierbabuena)", "1 litro de agua"],
  preparacion: "1. Lavar muy bien la cáscara de piña. 2. Hervir la cáscara en agua 15 minutos. 3. Dejar enfriar completamente. 4. Colar y guardar en frasco.",
  uso: "Tomar durante el día, 3–4 veces por semana.",
  recomendaciones: "Digestiva, reduce inflamación y retención de líquidos. Ideal para acelerar metabolismo de forma natural.",
  advertencias: "No en gastritis fuerte. Usar piña madura. No exceder la frecuencia.",
  duracion: 3,
  tiempoRecomendado: 14,
  comentarios: []
},
{
  id: 5002,
  titulo: "Bebida de Pepino con Limón",
  categoria: "peso",
  imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRf32_mRz6JR8QXS-aG34tF5UPg39N3hYu-4w&s",
  ingredientes: ["1/2 pepino fresco", "Jugo de 1 limón", "1 taza de agua"],
  preparacion: "1. Pelar y cortar el pepino en trozos. 2. Licuar pepino con agua. 3. Colar y agregar jugo de limón. 4. Servir inmediatamente.",
  uso: "Tomar en ayunas, durante 1 semana.",
  recomendaciones: "Hidratante, ayuda a eliminar grasa y toxinas. Bajo en calorías. Acelera eliminación de líquidos retenidos.",
  advertencias: "No si hay acidez fuerte o gastritis. Evitar en úlceras.",
  duracion: 1,
  tiempoRecomendado: 7,
  comentarios: []
},

{
  id: 5005,
  titulo: "Infusión de Diente de León (limpia hígado)",
  categoria: "peso",
  imagen: "https://img.salud.mapfre.es/wp-content/uploads/2022/07/diente-de-leon-infusion.jpg",
  ingredientes: ["1 cucharada de raíz de diente de león", "1 taza de agua"],
  preparacion: "1. Hervir agua. 2. Agregar raíz de diente de león. 3. Hervir 5 minutos. 4. Colar y tomar tibio.",
  uso: "Tomar en ayunas, durante 5 días.",
  recomendaciones: "Limpia el hígado y reduce acumulación de grasa. Depurativo natural potente.",
  advertencias: "Puede ser fuerte. No exceder 5 días. Consultar si tomas medicamentos. Embarazadas evitar.",
  duracion: 5,
  tiempoRecomendado: 5,
  comentarios: []
},
{
  id: 5006,
  titulo: "Jugo de Sandía Natural (diurético)",
  categoria: "peso",
  imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIR4rLwqveC_NBZ7dcseM0tWSiRvHg6LyV8g&s",
  ingredientes: ["2 tazas de sandía fresca picada", "1/2 taza de agua"],
  preparacion: "1. Lavar y cortar sandía en cubos. 2. Licuar con agua. 3. Colar. 4. Servir frío inmediatamente.",
  uso: "Durante el día, 3 veces por semana.",
  recomendaciones: "Diurético natural, ayuda a bajar peso eliminando líquidos. Muy bajo en calorías. Refrescante.",
  advertencias: "Moderar si hay azúcar alta en sangre. No abusar en diabetes.",
  duracion: 7,
  tiempoRecomendado: 21,
  comentarios: []
},
{
  id: 5007,
  titulo: "Infusión de Cola de Caballo (elimina líquidos)",
  categoria: "peso",
  imagen: "https://mejorconsalud.as.com/wp-content/uploads/2015/06/Cola-de-caballo-para-eliminar-l%C3%ADquidos-y-remineralizar-el-organismo.jpg",
  ingredientes: ["1 cucharada de cola de caballo seca", "1 taza de agua"],
  preparacion: "1. Hervir agua. 2. Agregar cola de caballo. 3. Hervir 10 minutos. 4. Colar y servir.",
  uso: "Tomar durante el día, máximo 1 semana.",
  recomendaciones: "Elimina líquidos retenidos de forma efectiva. Diurético natural muy potente.",
  advertencias: "No uso prolongado. Máximo 1 semana. Consultar si tienes problemas renales. Embarazadas evitar.",
  duracion: 1,
  tiempoRecomendado: 7,
  comentarios: []
},
{
  id: 5008,
  titulo: "Agua tibia con Limón (activa metabolismo)",
  categoria: "peso",
  imagen: "https://mejorconsalud.as.com/wp-content/uploads/2017/12/agua-limon-378x252.jpg?auto=format%2Ccompress&quality=75&width=3840&height=2160&fit=cover&gravity=center&sharp=true&progressive=true",
  ingredientes: ["1 limón", "1 taza de agua tibia"],
  preparacion: "1. Exprimir jugo de limón. 2. Verter en agua tibia. 3. Mezclar bien. 4. Servir inmediatamente.",
  uso: "En ayunas diariamente, consumo moderado.",
  recomendaciones: "Activa metabolismo desde la mañana. Ayuda a quemar grasas. Simple y eficaz.",
  advertencias: "No en gastritis o úlceras. Evitar exceso si hay sensibilidad dental.",
  duracion: 365,
  tiempoRecomendado: 30,
  comentarios: []
},
{
  id: 5009,
  titulo: "Infusión de Ortiga (depurativa y adelgazante)",
  categoria: "peso",
  imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_ITELspxXyuT-in5GFO6WadSHr0KsBS3jfg&s",
  ingredientes: ["1 cucharada de hojas de ortiga seca", "1 taza de agua"],
  preparacion: "1. Hervir agua. 2. Agregar ortiga. 3. Tapar y reposar 7 minutos. 4. Colar y tomar.",
  uso: "1 taza diaria, durante 5 días.",
  recomendaciones: "Depurativa potente, ayuda a bajar grasa. Rica en minerales. Acelera metabolismo.",
  advertencias: "Puede bajar presión. Consultar si tienes problemas de presión baja. No exceder 5 días.",
  duracion: 5,
  tiempoRecomendado: 5,
  comentarios: []
},
{
  id: 5010,
  titulo: "Ensalada de Pepino y Limón (baja en calorías)",
  categoria: "peso",
  imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjw5RfbwqT99oejYNFfnCKHeHxTzBbQTICsA&s",
  ingredientes: ["2 pepinos frescos", "Jugo de 1 limón", "Sal al gusto (mínima)", "Perejil fresco picado"],
  preparacion: "1. Lavar y cortar pepinos en rodajas. 2. Mezclar con jugo de limón. 3. Agregar sal mínima y perejil. 4. Servir fresca.",
  uso: "Como acompañamiento o almuerzo, consumir frecuentemente.",
  recomendaciones: "Muy baja en calorías, ideal para dietas de control de peso. Refrescante y nutritiva.",
  advertencias: "No exceso de sal. Usar pepinos frescos. Evitar si hay gastritis.",
  duracion: 1,
  tiempoRecomendado: 7,
  comentarios: []
},
{
  id: 5011,
  titulo: "Jugo de Naranja Natural (sin azúcar añadida)",
  categoria: "peso",
  imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReh5h4m_UeM-sjm3ZGiU00feqIK99QVMl1gA&s",
  ingredientes: ["2 naranjas maduras", "Agua (opcional)"],
  preparacion: "1. Exprimir naranjas frescas. 2. Colar el jugo. 3. Servir inmediatamente sin añadir azúcar. 4. Si prefieres menos concentrado, añadir poco agua.",
  uso: "Por la mañana, 3 veces por semana.",
  recomendaciones: "Ayuda a acelerar metabolismo. Rico en vitamina C. Sin azúcar procesado.",
  advertencias: "Moderar en diabetes. No agregar azúcar. Tomar inmediatamente después de exprimir.",
  duracion: 7,
  tiempoRecomendado: 21,
  comentarios: []
},
{
  id: 5012,
  titulo: "Infusión de Hoja de Naranja (reduce ansiedad por comer)",
  categoria: "peso",
  imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4UEGc4FXCqIx_FqYAcFVrCFjJwMVW5FZpjQ&s",
  ingredientes: ["5–7 hojas de naranja frescas", "1 taza de agua"],
  preparacion: "1. Hervir agua. 2. Agregar hojas de naranja. 3. Tapar y reposar 5 minutos. 4. Colar y servir.",
  uso: "En la noche, durante 5 días.",
  recomendaciones: "Reduce ansiedad por comer. Relaja y ayuda a dormir mejor. Control de apetito nocturno.",
  advertencias: "Puede dar sueño. No conducir después de tomar. Máximo 5 días.",
  duracion: 5,
  tiempoRecomendado: 5,
  comentarios: []
},
{
  id: 5013,
  titulo: "Agua de Berenjena (reduce colesterol)",
  categoria: "peso",
  imagen: "https://www.infobae.com/new-resizer/Uu0c54xmCg3-HiZ0iy8wy3Gz1Dw=/arc-anglerfish-arc2-prod-infobae/public/HP5JDOWNJZA37NUVWMZGNZJ7TA.png",
  ingredientes: ["1 berenjena mediana", "1 litro de agua"],
  preparacion: "1. Lavar bien la berenjena. 2. Cortar en rodajas finas con cáscara. 3. Verter en frasco con agua. 4. Dejar reposar toda la noche en refrigerador. 5. Colar al día siguiente.",
  uso: "Tomar en ayunas, durante 1 semana.",
  recomendaciones: "Reduce colesterol de forma efectiva. Absorbe grasas. Beneficiosa para la salud cardiovascular.",
  advertencias: "Sabor fuerte. Puede causar leve debilidad. No exceder 1 semana.",
  duracion: 1,
  tiempoRecomendado: 7,
  comentarios: []
},
{
  id: 5014,
  titulo: "Infusión de Menta (controla apetito)",
  categoria: "peso",
  imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG15g736J6O0crBpimJnted5U3ZRj5us8r3w&s",
  ingredientes: ["5–7 hojas de menta fresca", "1 taza de agua"],
  preparacion: "1. Hervir agua. 2. Agregar hojas de menta. 3. Tapar y reposar 5 minutos. 4. Colar y servir.",
  uso: "Tomar antes de comer, durante 5 días.",
  recomendaciones: "Controla apetito de forma natural. Mejora digestión. Refrescante.",
  advertencias: "No exceso. Máximo 5 días. Personas con úlcera, moderación.",
  duracion: 5,
  tiempoRecomendado: 5,
  comentarios: []
},
{
  id: 5015,
  titulo: "Té Verde con Miel (acelera metabolismo)",
  categoria: "peso",
  imagen: "https://vstatic.vietnam.vn/vietnam/resource/IMAGE/2026/01/07/1767719210548_kham-pha-the-gioi00-00-01-08still039.jpeg",
  ingredientes: ["1 bolsita de té verde", "1 taza de agua caliente", "1 cucharadita de miel (opcional)"],
  preparacion: "1. Hervir agua. 2. Agregar bolsita de té verde. 3. Reposar 3–5 minutos. 4. Agregar miel si deseas. 5. Servir.",
  uso: "Por la mañana, 4 veces por semana.",
  recomendaciones: "Acelera metabolismo. Rico en antioxidantes. Quema grasas de forma natural.",
  advertencias: "No en noches (efecto estimulante). Moderar en embarazo. Máximo miel pequeña cantidad.",
  duracion: 7,
  tiempoRecomendado: 21,
  comentarios: []
},
{
  id: 5016,
  titulo: "Jugo de Remolacha y Zanahoria (depurativo y energético)",
  categoria: "peso",
  imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjIfZXke7RhUD05No08VcEtBTt38RH0pO-Sg&s",
  ingredientes: ["1 remolacha mediana", "2 zanahorias", "1/2 taza de agua", "Jugo de 1/2 limón"],
  preparacion: "1. Lavar bien remolacha y zanahorias. 2. Cortar en trozos (con cáscara o sin, según preferencia). 3. Licuar con agua. 4. Colar. 5. Agregar jugo de limón.",
  uso: "Por la mañana, 3 veces por semana.",
  recomendaciones: "Depurativo potente, energético. Limpia el hígado. Acelera eliminación de grasas.",
  advertencias: "Puede manchar. Moderar en diabetes. Lavar bien verduras.",
  duracion: 7,
  tiempoRecomendado: 21,
  comentarios: []
},
{
  id: 5017,
  titulo: "Agua de Avena (saciante y controla peso)",
  categoria: "peso",
  imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6GOn1Gwwx9rb1RXhQpvYWpdiiDJOBei1FDA&s",
  ingredientes: ["1/2 taza de avena integral", "1 litro de agua", "1 rama de canela (opcional)", "Miel (opcional)"],
  preparacion: "1. Verter agua en olla. 2. Agregar avena. 3. Añadir canela si deseas. 4. Hervir 10 minutos removiendo. 5. Colar bien. 6. Guardar en frasco.",
  uso: "Tomar durante el día como bebida, 4 veces por semana.",
  recomendaciones: "Saciante natural, controla peso. Reduce sensación de hambre. Rica en fibra soluble.",
  advertencias: "Evitar si eres celíaco (usar avena sin gluten). No agregar azúcar. Colar bien.",
  duracion: 7,
  tiempoRecomendado: 21,
  comentarios: []
}
  ]; // fin array recetas

  /* =======================
     VARIABLES / ESTADO LOCAL
     ======================= */
  const LS_KEYS = {
    RECETAS: 'rc_recetas_v1',
    FAVORITOS: 'rc_favoritos_v1',
    CONFIG: 'rc_config_v1',
    DATOS_USUARIO: 'datosUsuario'
  };

  let favoritos = JSON.parse(localStorage.getItem(LS_KEYS.FAVORITOS) || '[]') || [];
  let recetasFiltradas = [...recetas];
  let currentCategory = 'todas';
  let currentLanguage = localStorage.getItem('language') || 'es';
  let currentTheme = localStorage.getItem('theme') || localStorage.getItem('darkMode') === '1' ? 'dark' : 'light';
  let isFullscreen = false;

  /* ================
     UTILIDADES
     ================ */
  function safeText(str) {
    if (str == null) return '';
    return String(str).replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function t(key, params = {}) {
    let text = (translations[currentLanguage] && translations[currentLanguage][key]) || (translations['es'] && translations['es'][key]) || key;
    Object.keys(params).forEach(param => {
      text = text.replace(new RegExp(`{${param}}`, 'g'), params[param]);
    });
    return text;
  }

  /* ================
     RENDER / UI
     ================ */
  function renderRecetas(list) {
    const recetasContainer = document.getElementById('recetas-container');
    if (!recetasContainer) return;
    recetasContainer.innerHTML = '';

    list.forEach((receta, idx) => {
      const isFavorito = favoritos.some(f => f.id === receta.id);
      const card = document.createElement('div');
      card.className = 'receta-card';
      card.dataset.id = receta.id;
      // Establecer color de fondo será manejado por aplicarColoresRecetas
      card.innerHTML = `
        <img loading="lazy" src="${safeText(receta.imagen)}" alt="${safeText(receta.titulo)}" class="receta-img">
        <div class="receta-info">
          <h3 class="receta-title">${safeText(receta.titulo)}</h3>
          <span class="receta-category">${safeText(receta.categoria)}</span>
          <div class="receta-actions">
            <button class="btn btn-primary action-download" data-id="${receta.id}">${t('recipe.download')}</button>
            <button class="btn ${isFavorito ? 'btn-danger' : 'btn-primary'} action-fav" data-id="${receta.id}" data-favorito>${isFavorito ? '<i class="fas fa-heart"></i>' : '<i class="far fa-heart"></i>'}</button>
          </div>
        </div>
      `;
      recetasContainer.appendChild(card);
    });

    // Aplica colores (función incluida en tu script original)
    if (typeof aplicarColoresRecetas === 'function') {
      aplicarColoresRecetas();
    } else {
      // fallback: asigna colores suaves por índice si la función no existe
      const coloresSuaves = [
        "#ffe5ec","#e0f7fa","#fcf6bd","#d0f4de","#ffd6e0","#fde4cf","#c7d8f4","#fff1f0","#e7c6ff","#f9f6ff",
        "#d8e2dc","#fceabb","#b5ead7","#fcd5ce","#b5ead7","#f9c6c9"
      ];
      document.querySelectorAll('.receta-card').forEach((card, idx) => {
        const color = coloresSuaves[idx % coloresSuaves.length];
        card.style.background = color;
        card.style.borderColor = color;
      });
    }
  }

  function generarDiasCronograma(recetaId, totalDias) {
    let html = '';
    const cronograma = JSON.parse(localStorage.getItem(`cronograma-${recetaId}`) || '[]');
    for (let i = 1; i <= totalDias; i++) {
      const usado = cronograma.includes(i);
      html += `<div class="dia ${usado ? 'used' : ''}" data-receta-id="${recetaId}" data-dia="${i}">${i}</div>`;
    }
    return html;
  }

  function actualizarProgreso(recetaId, totalDias) {
    const cronograma = JSON.parse(localStorage.getItem(`cronograma-${recetaId}`) || '[]');
    const diasUsados = cronograma.length;
    const porcentaje = totalDias ? Math.round((diasUsados / totalDias) * 100) : 0;

    const diasUsadosElement = document.getElementById('dias-usados');
    const progresoFillElement = document.getElementById('progreso-fill');
    const progresoTextElement = document.getElementById('progreso-text');

    if (diasUsadosElement) diasUsadosElement.textContent = diasUsados;
    if (progresoFillElement) progresoFillElement.style.width = `${porcentaje}%`;
    if (progresoTextElement) progresoTextElement.textContent = t('progress', {percent: porcentaje});
  }

  function renderComentarios(comentarios) {
    if (!comentarios || comentarios.length === 0) {
      return `<p>${t('comments.no')}</p>`;
    }
    return comentarios.map(comentario => `
      <div class="comentario">
        <div class="autor">${t('comments.author')}: ${safeText(comentario.autor)}</div>
        <div class="fecha">${t('comments.date')}: ${safeText(comentario.fecha)}</div>
        <p class="texto">${safeText(comentario.texto)}</p>
      </div>
    `).join('');
  }

  /* ================
     ACCIONES (favoritos, comentarios, descarga, cronograma)
     ================ */
  function toggleFavorito(receta) {
    if (!receta) return;
    const index = favoritos.findIndex(fav => fav.id === receta.id);
    if (index !== -1) {
      favoritos.splice(index, 1);
    } else {
      favoritos.push({ id: receta.id, titulo: receta.titulo, imagen: receta.imagen, categoria: receta.categoria });
    }
    localStorage.setItem(LS_KEYS.FAVORITOS, JSON.stringify(favoritos));
    // actualizar UI (re-render)
    recetasFiltradas = currentCategory === 'todas' ? [...recetas] : recetas.filter(r => r.categoria === currentCategory);
    renderRecetas(recetasFiltradas);
  }

  function mostrarFavoritos() {
    const modalFavoritos = document.getElementById('modal-favoritos');
    const favoritosContainer = document.getElementById('favoritos-container');
    if (!modalFavoritos || !favoritosContainer) return;

    favoritosContainer.innerHTML = '';
    if (favoritos.length === 0) {
      favoritosContainer.innerHTML = '<p>No tienes recetas favoritas aún.</p>';
    } else {
      favoritos.forEach(receta => {
        const favoritoItem = document.createElement('div');
        favoritoItem.className = 'favorito-item';
        favoritoItem.innerHTML = `
          <img src="${safeText(receta.imagen)}" alt="${safeText(receta.titulo)}">
          <div>
            <h4>${safeText(receta.titulo)}</h4>
            <span>${safeText(receta.categoria)}</span>
            <div style="margin-top:8px;">
              <button class="btn btn-primary fav-download" data-id="${receta.id}">${t('recipe.download')}</button>
              <button class="btn btn-danger fav-remove" data-id="${receta.id}">${t('recipe.favorite.remove')}</button>
            </div>
          </div>
        `;
        favoritosContainer.appendChild(favoritoItem);
      });

      // listeners en favoritosContainer
      favoritosContainer.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          const recetaId = parseInt(btn.getAttribute('data-id'));
          const recetaObj = recetas.find(r => r.id === recetaId);
          if (btn.classList.contains('fav-download') && recetaObj) {
            descargarReceta(recetaObj);
            modalFavoritos.style.display = 'none';
          } else if (btn.classList.contains('fav-remove')) {
            const idx = favoritos.findIndex(f => f.id === recetaId);
            if (idx !== -1) {
              favoritos.splice(idx, 1);
              localStorage.setItem(LS_KEYS.FAVORITOS, JSON.stringify(favoritos));
              mostrarFavoritos(); // refresh
              renderRecetas(recetasFiltradas);
            }
          }
        });
      });
    }

    modalFavoritos.style.display = 'block';
  }

  function descargarReceta(receta) {
    if (!receta) return;
    const contenido = `
${t('recipe.ingredients')}:
${(receta.ingredientes || []).map(ing => `- ${ing}`).join('\n')}

${t('recipe.preparation')}:
${receta.preparacion}

${t('recipe.use')}:
${receta.uso}

${t('recipe.recommendations')}:
${receta.recomendaciones}

${t('recipe.warnings')}:
${receta.advertencias}

${t('recipe.schedule.info', {days: receta.tiempoRecomendado})}
    `;
    const blob = new Blob([contenido], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(receta.titulo || 'receta').replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function agregarComentario(recetaId, texto) {
    const receta = recetas.find(r => r.id === recetaId);
    if (!receta) return;
    const nuevoComentario = {
      autor: "Usuario Anónimo",
      fecha: new Date().toLocaleDateString(),
      texto: texto
    };
    receta.comentarios = receta.comentarios || [];
    receta.comentarios.push(nuevoComentario);
    // Persistir recetas con comentarios en localStorage (clave de respaldo)
    try {
      localStorage.setItem('recetas', JSON.stringify(recetas));
    } catch (e) {
      console.warn('No se pudo guardar recetas en localStorage', e);
    }
  }

  function toggleDiaCronograma(recetaId, dia) {
    let cronograma = JSON.parse(localStorage.getItem(`cronograma-${recetaId}`) || '[]');
    if (!Array.isArray(cronograma)) cronograma = [];
    if (cronograma.includes(dia)) cronograma = cronograma.filter(d => d !== dia);
    else cronograma.push(dia);
    localStorage.setItem(`cronograma-${recetaId}`, JSON.stringify(cronograma));
    // Actualizar vista si estamos en modal
    const diaElement = document.querySelector(`.dia[data-receta-id="${recetaId}"][data-dia="${dia}"]`);
    if (diaElement) diaElement.classList.toggle('used');
    const receta = recetas.find(r => r.id === recetaId);
    if (receta) actualizarProgreso(recetaId, receta.tiempoRecomendado);
  }

  /* ================
     MODALES / DETALLE
     ================ */
  function mostrarDetalleReceta(recetaId) {
    const receta = recetas.find(r => r.id === recetaId);
    if (!receta) return;
    const modalReceta = document.getElementById('modal-receta');
    const detalleReceta = document.getElementById('detalle-receta');
    if (!modalReceta || !detalleReceta) return;

    const isFavorito = favoritos.some(fav => fav.id === receta.id);

    detalleReceta.innerHTML = `
      <div class="detalle-header">
        <img src="${safeText(receta.imagen)}" alt="${safeText(receta.titulo)}" class="detalle-img">
        <div class="detalle-info">
          <h2>${safeText(receta.titulo)}</h2>
          <span class="category">${safeText(receta.categoria)}</span>
          <div class="receta-actions">
            <button class="btn btn-primary" id="descargar-receta">${t('recipe.download')}</button>
            <button class="btn ${isFavorito ? 'btn-danger' : 'btn-primary'}" id="toggle-favorito">${isFavorito ? t('recipe.favorite.remove') : t('recipe.favorite.add')}</button>
            <button class="btn btn-primary" id="fullscreen-btn"><i class="fas fa-expand"></i> ${t('fullscreen')}</button>
          </div>
        </div>
      </div>

      <div class="detalle-section">
        <h3>${t('recipe.ingredients')}</h3>
        <ul>
          ${(receta.ingredientes || []).map(ing => `<li>${safeText(ing)}</li>`).join('')}
        </ul>
      </div>

      <div class="detalle-section">
        <h3>${t('recipe.preparation')}</h3>
        <p>${safeText(receta.preparacion)}</p>
      </div>

      <div class="detalle-section">
        <h3>${t('recipe.use')}</h3>
        <p>${safeText(receta.uso)}</p>
      </div>

      <div class="detalle-section">
        <h3>${t('recipe.recommendations')}</h3>
        <p>${safeText(receta.recomendaciones)}</p>
      </div>

      <div class="detalle-section">
        <h3>${t('recipe.warnings')}</h3>
        <p>${safeText(receta.advertencias)}</p>
      </div>

      <div class="cronograma">
        <h3>${t('recipe.schedule')}</h3>
        <p class="cronograma-info">${t('recipe.schedule.info', {days: receta.tiempoRecomendado})}</p>
        <div class="dias-container" id="dias-container">
          ${generarDiasCronograma(receta.id, receta.tiempoRecomendado)}
        </div>
        <div class="progreso-bar">
          <div class="progreso-fill" id="progreso-fill"></div>
        </div>
        <div class="cronograma-info">
          <p>${t('recipe.schedule.days', {used: '<span id="dias-usados">0</span>', total: receta.tiempoRecomendado})}</p>
          <p id="progreso-text">${t('progress', {percent: 0})}</p>
        </div>
      </div>

      <div class="comentarios-section">
        <h3>${t('recipe.comments')}</h3>
        <div id="comentarios-container">
          ${renderComentarios(receta.comentarios || [])}
        </div>
        <div class="nuevo-comentario">
          <h4>${t('recipe.comments.add')}</h4>
          <textarea id="nuevo-comentario-texto" placeholder="${t('recipe.comments.placeholder')}"></textarea>
          <button id="agregar-comentario" class="btn btn-primary">${t('recipe.comments.submit')}</button>
        </div>
      </div>
    `;

    modalReceta.style.display = 'block';

    // listeners dentro del modal
    const descargarBtn = document.getElementById('descargar-receta');
    if (descargarBtn) descargarBtn.addEventListener('click', () => descargarReceta(receta));

    const toggleFav = document.getElementById('toggle-favorito');
    if (toggleFav) toggleFav.addEventListener('click', () => {
      toggleFavorito(receta);
      mostrarDetalleReceta(receta.id); // actualizar modal
    });

    const fullscreenBtn = document.getElementById('fullscreen-btn');
    if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);

    // dias cronograma
    document.querySelectorAll('.dia').forEach(dia => {
      dia.addEventListener('click', () => {
        const recetaId = parseInt(dia.getAttribute('data-receta-id'));
        const diaNumero = parseInt(dia.getAttribute('data-dia'));
        toggleDiaCronograma(recetaId, diaNumero);
      });
    });

    // comentarios
    const agregarBtn = document.getElementById('agregar-comentario');
    if (agregarBtn) {
      agregarBtn.addEventListener('click', () => {
        const textoRaw = document.getElementById('nuevo-comentario-texto').value.trim();
        if (!textoRaw) return;
        // sanitizar básico para evitar inyección
        const safe = textoRaw.replace(/</g, '&lt;').replace(/>/g, '&gt;');
        agregarComentario(receta.id, safe);
        // actualizar persistencia de recetas
        try {
          localStorage.setItem('recetas', JSON.stringify(recetas));
        } catch (e) { /* ignore */ }
        mostrarDetalleReceta(receta.id);
      });
    }

    actualizarProgreso(receta.id, receta.tiempoRecomendado);
  }

  /* ================
     FULLSCREEN
     ================ */
  function toggleFullscreen() {
    const modalReceta = document.getElementById('modal-receta');
    if (!modalReceta) return;
    if (!isFullscreen) {
      if (modalReceta.requestFullscreen) modalReceta.requestFullscreen();
      else if (modalReceta.webkitRequestFullscreen) modalReceta.webkitRequestFullscreen();
      else if (modalReceta.msRequestFullscreen) modalReceta.msRequestFullscreen();
    } else {
      if (document.exitFullscreen) document.exitFullscreen();
      else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      else if (document.msExitFullscreen) document.msExitFullscreen();
    }
    isFullscreen = !isFullscreen;
  }

  /* ================
     HELPERS UI: TOAST, MODAL CLOSE
     ================ */
  function showToast(mensaje = "¡Acción realizada!") {
    const toast = document.getElementById('toast');
    if (!toast) {
      // si no hay toast en DOM, crear uno temporal
      const tmp = document.createElement('div');
      tmp.className = 'toast show';
      tmp.style.position = 'fixed';
      tmp.style.left = '50%';
      tmp.style.bottom = '45px';
      tmp.style.transform = 'translateX(-50%)';
      tmp.style.zIndex = 99999;
      tmp.textContent = mensaje;
      document.body.appendChild(tmp);
      setTimeout(() => document.body.removeChild(tmp), 2200);
      return;
    }
    toast.textContent = mensaje;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2300);
  }

  function closeAllModals() {
    document.querySelectorAll('.modal').forEach(m => {
      m.style.display = 'none';
      m.classList.remove('abierto');
    });
  }

  /* ================
     INIT: UNIFICADO (DOMContentLoaded)
     ================ */
  document.addEventListener('DOMContentLoaded', function () {
    // Evitar múltiples inicializaciones en caso de que el script se cargue doble
    if (window.__RC_INITIALIZED__) return;
    window.__RC_INITIALIZED__ = true;

    // Elementos del DOM principales
    const recetasContainerEl = document.getElementById('recetas-container');
    const modalRecetaEl = document.getElementById('modal-receta');
    const modalFavoritosEl = document.getElementById('modal-favoritos');
    const modalConfigEl = document.getElementById('modal-config');
    const detalleRecetaEl = document.getElementById('detalle-receta');
    const favoritosContainerEl = document.getElementById('favoritos-container');
    const menuBtn = document.getElementById('menu-btn');
    const navMenu = document.getElementById('nav-menu');
    const favoritosBtn = document.getElementById('favoritos-btn');
    const configBtn = document.getElementById('config-btn');
    const saveConfigBtn = document.getElementById('save-config');
    const closeBtns = document.querySelectorAll('.close');
    const categoryLinks = document.querySelectorAll('[data-category]');
    const portada = document.getElementById('portada');
    const entrarBtn = document.getElementById('entrarBtn');
    const bienvenidaMsg = document.getElementById('bienvenidaMensaje');
    const toggleThemeBtn = document.getElementById('toggle-theme-btn');
    const themeIcon = document.getElementById('theme-icon');

    // Aplicar idioma/tema inicial
    applyLanguage(currentLanguage);
    applyTheme(currentTheme);

    // Render inicial
    renderRecetas(recetasFiltradas);

    // Delegación eventos en grid
    if (recetasContainerEl) {
      recetasContainerEl.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        const card = e.target.closest('.receta-card');
        if (btn) {
          const recetaId = parseInt(btn.getAttribute('data-id'));
          if (btn.classList.contains('action-download')) {
            const receta = recetas.find(r => r.id === recetaId);
            if (receta) descargarReceta(receta);
            return;
          }
          if (btn.classList.contains('action-fav')) {
            const receta = recetas.find(r => r.id === recetaId);
            if (receta) toggleFavorito(receta);
            return;
          }
        }
        if (card) {
          const recetaId = parseInt(card.dataset.id);
          mostrarDetalleReceta(recetaId);
        }
      });
    }

    // Menu mobile
    if (menuBtn && navMenu) {
      menuBtn.addEventListener('click', () => navMenu.classList.toggle('active'));
    }

    // Favoritos modal
    if (favoritosBtn) {
      favoritosBtn.addEventListener('click', (e) => {
        e.preventDefault();
        mostrarFavoritos();
      });
    }

    // Config modal
    if (configBtn) {
      configBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (modalConfigEl) {
          modalConfigEl.style.display = 'block';
          modalConfigEl.classList.add('abierto');
        }
      });
    }

    // Save config
    if (saveConfigBtn) {
      saveConfigBtn.addEventListener('click', () => {
        const themeSel = document.getElementById('theme');
        const notifications = document.getElementById('notifications');
        const languageSel = document.getElementById('language');
        const themeVal = themeSel ? themeSel.value : currentTheme;
        const languageVal = languageSel ? languageSel.value : currentLanguage;
        const notificationsVal = notifications ? notifications.checked : false;
        currentTheme = themeVal;
        currentLanguage = languageVal;
        localStorage.setItem('theme', themeVal);
        localStorage.setItem('language', languageVal);
        localStorage.setItem('notifications', notificationsVal ? '1' : '0');
        applyTheme(themeVal);
        applyLanguage(languageVal);
        showToast(t('settings.save') || 'Guardado');
        if (modalConfigEl) {
          modalConfigEl.style.display = 'none';
          modalConfigEl.classList.remove('abierto');
        }
      });
    }

    // Cerrar modales
    closeBtns.forEach(btn => {
      btn.addEventListener('click', closeAllModals);
    });

    // Cerrar al click fuera
    window.addEventListener('click', (e) => {
      if (e.target === modalRecetaEl) modalRecetaEl.style.display = 'none';
      if (e.target === modalFavoritosEl) modalFavoritosEl.style.display = 'none';
      if (e.target === modalConfigEl) modalConfigEl.style.display = 'none';
    });

    // Categorías
    categoryLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const category = link.getAttribute('data-category');
        currentCategory = category;
        categoryLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        if (category === 'todas') recetasFiltradas = [...recetas];
        else recetasFiltradas = recetas.filter(receta => receta.categoria === category);
        renderRecetas(recetasFiltradas);
      });
    });

    // Portada: entrar
    if (entrarBtn) {
      // Oculta header/main al inicio (index.html ya lo hace, aquí solo el botón)
      entrarBtn.addEventListener('click', function () {
        if (portada) portada.classList.add('oculto');
        if (bienvenidaMsg) {
          bienvenidaMsg.classList.remove('oculto');
          bienvenidaMsg.classList.add('mostrar');
          setTimeout(() => bienvenidaMsg.classList.remove('mostrar'), 2000);
        }
        document.querySelector('header').style.display = '';
        document.querySelector('main').style.display = '';
      });
    }

    // Guardar usuario (modal de nombre/institución)
    const modalNombre = document.getElementById('modal-nombre-institucion');
    const btnGuardar = document.getElementById('guardar-nombre-institucion');
    const inputNombre = document.getElementById('input-nombre');
    const inputInstitucion = document.getElementById('input-institucion');
    const usuarioInfo = document.getElementById('usuario-info');
    const nombreUsuario = document.getElementById('nombre-usuario');
    const institucionUsuario = document.getElementById('institucion-usuario');

    function mostrarUsuario() {
      const datos = JSON.parse(localStorage.getItem('datosUsuario') || '{}');
      if (datos.nombre) nombreUsuario.textContent = datos.nombre;
      if (datos.institucion) institucionUsuario.textContent = datos.institucion;
      if (usuarioInfo) usuarioInfo.style.display = 'block';
    }

    const datosGuardados = JSON.parse(localStorage.getItem('datosUsuario') || '{}');
    if (modalNombre) {
      if (!datosGuardados.nombre || !datosGuardados.institucion) {
        modalNombre.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      } else {
        modalNombre.style.display = 'none';
        mostrarUsuario();
      }
    }

    if (btnGuardar) {
      btnGuardar.onclick = function () {
        const nombre = (inputNombre.value || '').trim();
        const inst = (inputInstitucion.value || '').trim();
        if (nombre.length < 2 || inst.length < 2) {
          if (inputNombre) inputNombre.style.borderColor = nombre.length < 2 ? "#ff1744" : "#ffd6e0";
          if (inputInstitucion) inputInstitucion.style.borderColor = inst.length < 2 ? "#ff1744" : "#ffd6e0";
          return;
        }
        localStorage.setItem('datosUsuario', JSON.stringify({ nombre, institucion: inst }));
        if (modalNombre) modalNombre.style.display = 'none';
        document.body.style.overflow = '';
        mostrarUsuario();
      };
    }

    // Botón favoritos y configuración en header (si están como elementos <a> con ids)
    if (favoritosBtn) favoritosBtn.addEventListener('click', (e) => { e.preventDefault(); mostrarFavoritos(); });
    if (configBtn) configBtn.addEventListener('click', (e) => { e.preventDefault(); if (modalConfigEl) modalConfigEl.style.display = 'block'; });

    // Fullscreen change detect
    document.addEventListener('fullscreenchange', () => {
      isFullscreen = !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
    });

    // Toggle-theme button
    const btnToggleTheme = document.getElementById('toggle-theme-btn');
    if (btnToggleTheme) {
      btnToggleTheme.addEventListener('click', () => {
        const next = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
        applyTheme(next);
        // guardar preferencia
        localStorage.setItem('theme', next);
        // actualiza icono si existe
        const ico = document.getElementById('theme-icon');
        if (ico) ico.className = document.body.classList.contains('dark-theme') ? 'fa fa-sun' : 'fa fa-moon';
      });
    }

    // Evitar duplicados si se cargó CSS/JS dos veces: aplicarColoresRecetas solo una vez
    if (typeof aplicarColoresRecetas === 'function' && !window.__RC_COLORS_APPLIED__) {
      window.__RC_COLORS_APPLIED__ = true;
      aplicarColoresRecetas();
    }

    // Si en localStorage hay recetas guardadas con comentarios, cargar (no sobrescribo tus recetas por defecto)
    const recetasGuardadas = localStorage.getItem('recetas');
    if (recetasGuardadas) {
      try {
        const parsed = JSON.parse(recetasGuardadas);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // fusionar comentarios / reemplazar por completo por seguridad
          // (intentamos mantener tu listado original si ls está vacío)
          // Sólo reemplazamos si el arreglo tiene objetos válidos
          // Para evitar romper el dataset dejamos la lista del archivo si ls es inválida
          // Aquí optamos por usar parsed como fuente de verdad si contiene elementos
          // (esto permite persistir comentarios creados por el usuario)
          if (parsed.length > 0) {
            // reemplazar contenido de recetas con guardado
            // Mantener referencia original (NO eliminar objetos originales del array que puede ser usado en otros puntos)
            // Simple approach: reemplazamos recetasFiltradas y usamos parsed como recetas "en uso"
            // (Si prefieres mantener recetas definidas en código y mezclar comentarios, dímelo y lo ajusto)
            while (recetas.length) recetas.pop();
            parsed.forEach(r => recetas.push(r));
            recetasFiltradas = [...recetas];
            renderRecetas(recetasFiltradas);
          }
        }
      } catch (e) {
        console.warn('recetas en localStorage corruptas');
      }
    }

    // Fin init
  }); // end DOMContentLoaded
/* ============================================
   OPTIMIZACIÓN MÓVIL - JAVASCRIPT
   ============================================ */

// Scroll horizontal para nav en móvil
const navMenu = document.getElementById('nav-menu');
if (navMenu) {
    let isDown = false;
    let startX;
    let scrollLeft;
    
    navMenu.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - navMenu.offsetLeft;
        scrollLeft = navMenu.scrollLeft;
    });
    
    navMenu.addEventListener('mouseleave', () => { isDown = false; });
    navMenu.addEventListener('mouseup', () => { isDown = false; });
    
    navMenu.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - navMenu.offsetLeft;
        const walk = (x - startX) * 2;
        navMenu.scrollLeft = scrollLeft - walk;
    });
}

// Botón flotante de categorías
const categoriasToggle = document.getElementById('categorias-toggle');
if (categoriasToggle) {
    categoriasToggle.addEventListener('click', () => {
        navMenu.scrollIntoView({ behavior: 'smooth' });
    });
}

// Detectar dispositivo móvil
function isMobile() {
    return window.innerWidth <= 768;
}

// Ajustar grid según dispositivo
function ajustarGrid() {
    const grid = document.querySelector('.recetas-grid');
    if (!grid) return;
    
    if (isMobile()) {
        grid.style.gridTemplateColumns = '1fr';
    } else {
        grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(280px, 1fr))';
    }
}

// Ejecutar al cargar y al redimensionar
window.addEventListener('resize', ajustarGrid);
ajustarGrid();

// Cerrar menú móvil al seleccionar categoría
const categoryLinks = document.querySelectorAll('[data-category]');
categoryLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (isMobile() && navMenu) {
            navMenu.classList.remove('active');
        }
    });
});

// Optimizar imágenes lazy loading
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
});
  /* =======================
     FUNCIONES DE TEMA E IDIOMA (exportadas localmente)
     ======================= */
  function applyLanguage(lang) {
    currentLanguage = lang;
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        element.textContent = translations[lang][key];
      }
    });
    const sel = document.getElementById('language');
    if (sel) sel.value = lang;
    localStorage.setItem('language', lang);
  }

  function applyTheme(theme) {
    currentTheme = theme;
    if (theme === 'dark') {
      document.body.classList.add('dark-theme');
    } else {
      document.body.classList.remove('dark-theme');
    }
    const sel = document.getElementById('theme');
    if (sel) sel.value = theme;
    localStorage.setItem('theme', theme);
  }

  /* =======================
     REEXPORT PARA DEBUG (opcional)
     ======================= */
  window.__rc_app__ = {
    recetas,
    translations,
    renderRecetas,
    mostrarDetalleReceta,
    toggleFavorito,
    agregarComentario,
    descargarReceta
  };
})(); // fin IIFE
