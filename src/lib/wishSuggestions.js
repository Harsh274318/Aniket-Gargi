/* Wish suggestions in English and Hindi (written in English letters, e.g. "Shadi ki hardik shubhkamnayein").
   Each wish = opening + blessing + closing. Every part is a complete sentence on its own,
   so any combination reads naturally. 12 x 12 x 8 = 1,152 wishes per language (2,304 in total; Hindi is written in English letters (Hinglish)). */

const EN = {
  open: [
    'Congratulations to the beautiful couple!',
    'Heartiest congratulations, Aniket & Gargi!',
    'What a wonderful day this is!',
    'So happy for you both!',
    'Wishing you a very happy wedding day!',
    'Two hearts, one beautiful journey begins today.',
    'Congratulations on finding your forever person!',
    'This is the start of something magical.',
    'Cheers to the bride and groom!',
    'Such a perfect match, made in heaven.',
    'Sending you both a big hug and lots of love!',
    'A new chapter begins, and what a lovely one it is!',
  ],
  body: [
    'May your love grow stronger with every passing year.',
    'May your home always be filled with laughter, warmth and peace.',
    'May every day together be better than the one before.',
    'May you always be each other\'s best friend and biggest support.',
    'May God bless you with endless happiness and good health.',
    'May your life together be full of joy, understanding and trust.',
    'May all your dreams come true, one after the other.',
    'May you always find your way back to each other with a smile.',
    'May your journey be as beautiful as this wedding day.',
    'May the love you share light up every corner of your life.',
    'May you grow old together with love that never fades.',
    'May every sunrise bring you new reasons to smile together.',
  ],
  close: [
    'Lots of love and blessings!',
    'Can\'t wait to celebrate with you!',
    'Always with you in our hearts.',
    'God bless you both!',
    'Wishing you a lifetime of happiness.',
    'Forever cheering for you two!',
    'With love and best wishes always.',
    'Enjoy every single moment!',
  ],
};

const HI = {
  open: [
    'Navvivahit jode ko hardik badhai!',
    'Aniket aur Gargi, aapko shadi ki dher saari shubhkamnayein!',
    'Aaj ka din bahut hi khaas aur sundar hai!',
    'Aap dono ke liye bahut khush hun!',
    'Shadi ki hardik shubhkamnayein!',
    'Do dil, ek khoobsurat safar ki aaj se shuruaat.',
    'Apna jeevansathi milne par dil se badhai!',
    'Yeh ek sundar kahani ki shuruaat hai.',
    'Dulha-dulhan ko bahut-bahut mubarak ho!',
    'Bhagwan ne kya khoob jodi banayi hai.',
    'Aap dono ko dher saara pyaar aur aashirwad!',
    'Jeevan ka naya adhyay bahut mangalmay ho!',
  ],
  body: [
    'Aapka pyaar har saal aur gehra hota jaye.',
    'Aapka ghar hamesha hansi, khushiyon aur shanti se bhara rahe.',
    'Saath bitaya har din pichhle din se behtar ho.',
    'Aap hamesha ek-doosre ke sabse achhe dost aur sahara bane rahein.',
    'Bhagwan aapko apaar khushiyan aur achhi sehat de.',
    'Aapka jeevan pyaar, samajh aur vishwas se bhara rahe.',
    'Aapke saare sapne ek-ek karke poore hon.',
    'Aap hamesha muskurakar ek-doosre ka saath nibhate rahein.',
    'Aapka safar is shadi ke din jitna hi sundar ho.',
    'Aapka pyaar aapke jeevan ke har kone ko roshan kare.',
    'Aap dono aise pyaar ke saath boodhe hon jo kabhi feeka na pade.',
    'Har subah aapko saath muskurane ki nayi wajah de.',
  ],
  close: [
    'Dher saara pyaar aur aashirwad!',
    'Aapke saath jashn manane ka besabri se intezaar hai!',
    'Hum hamesha aapke saath hain.',
    'Bhagwan aap dono ka bhala kare!',
    'Jeevan bhar ki khushiyan mubarak hon.',
    'Hamesha aapke liye taaliyan bajate rahenge!',
    'Pyaar aur shubhkamnaon ke saath.',
    'Har pal ka anand leejiye!',
  ],
};

const pick = (a) => a[Math.floor(Math.random() * a.length)];
const build = (L) => `${pick(L.open)} ${pick(L.body)} ${pick(L.close)}`;

export const SUGGESTION_COUNT = 2 * EN.open.length * EN.body.length * EN.close.length;

/** Returns one random wish, in English or Hindi. Never the same as `previous`. */
export function suggestWish(previous = '') {
  let w;
  do {
    w = build(Math.random() < 0.5 ? EN : HI);
  } while (w === previous);
  return w;
}
