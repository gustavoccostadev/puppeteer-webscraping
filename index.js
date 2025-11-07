const pup = require("puppeteer");

const url = "https://www.mercadolivre.com.br/";
const searchFor = "macbook";

let c = 1;
const list = [];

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

  const links = await page.$$eval('.ui-search-layout__item a.ui-search-link', el => el.map(link => link.href));
  
 try{
  for(const link of links){
    console.log("Pagina", c)
    const page = await browser.newPage();
    await page.goto(link, { waitUntil: "networkidle2" });
    await page.waitForSelector(".ui-pdp-title")

    const title = await page.$eval('.ui-pdp-title', el => el.innerText);

    const priceElement = await page.$('.andes-money-amount__fraction');
    const price = priceElement
      ? await page.evaluate(el => el.innerText, priceElement)
      : "Preço não disponível";

    const seller = await page.evaluate(() => {
      const el = document.querySelector(".ui-pdp-seller__link-trigger-button")
      if(!el) return null
      return el.innerText
    })
  
  


    const obj = {}
    obj.title = title
    obj.price = price
    (seller ? obj.seller = seller : '')
    obj.link = link                                                                                                                                                           
    
    list.push(obj)
    
    c++;
  }
} catch (err) {
  console.error("Erro durante scraping:", err);
}
  
  console.log(list)

  await new Promise(r => setTimeout(r, 3000));

  await browser.close();
})();
