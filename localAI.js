module.exports = function localAI(text) {
  text = text.toLowerCase();

  if (text.includes("مرحبا") || text.includes("اهلا"))
    return "هلا رورو 🌸 كيفك؟";

  if (text.includes("كيفك"))
    return "تمام الحمدلله، وإنتِ كيفك؟ 💗";

  if (text.includes("شو تعملي"))
    return "عم استناك تحكي معي 😼💗";

  if (text.includes("احبك"))
    return "انا بوت يا رورو، بس موجودة دايماً لمساعدتك 🌸";

  if (text.includes("توقفي"))
    return "تمام رورو 🌸 أوقفت الجلسة";

  return "ممم فهمت عليك 🌸 تابعي احكيلي أكتر؟";
};