const pup = require("puppeteer");

const url = "https://www.mercadolivre.com.br/";
const searchFor = "macbook";

let c = 1;

(async () => {
  const browser = await pup.launch({ headless: false });
  const page = await browser.newPage();
  console.log("Iniciei");

  await page.goto(url, { waitUntil: "networkidle2" });
  console.log("Fui para a URL!");

  await page.waitForSelector("#cb1-edit");

  await page.type("#cb1-edit", searchFor);

  await Promise.all([
    page.waitForNavigation({ waitUntil: "networkidle2" }),
    page.click(".nav-search-btn")
  ])

  const links = await page.$$eval('.ui-search-layout__item > a', el => el.map(link => link.href));
  
  for(const link of links){
    console.log("Pagina", c)
    await page.goto(link)
    await page.waitForSelector(".ui-pdp-title")

    const title = await page.$eval('.ui-pdp-title', element => element.innerText);
    const price = await page.$eval('.andes-money-amount__fraction', element => element.innerText);

    const obj = {title, price}
    console.log(obj)
    
    c++;
  }

  await new Promise(r => setTimeout(r, 3000));

  await browser.close();
})();
