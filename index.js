import puppeteer from "puppeteer";
import fs from "fs";

const scrape = async () => {
    // Launch the browser and open a new blank page.
    const browser = await puppeteer.launch();

    const pages = await browser.newPage();

    const all_Books = [];
    let currPage = 1;
    const maxPage = 2;

    while(currPage <= maxPage){
        // Navigate the page to a URL
        const url = `https://books.toscrape.com/catalogue/page-${currPage}.html`;
        await pages.goto(url);


        const books = await pages.evaluate(() => {
        const bookElements = document.querySelectorAll('.product_pod');

            return Array.from(bookElements).map((book) => {
                const title = book.querySelector("h3 a").getAttribute("title");
                const star = book.querySelector(".star-rating").classList[1];
                const price = book.querySelector(".price_color").innerText;
                const stock = book.querySelector(".instock.availability").innerText.trim();
                const link = book.querySelector("h3 a").getAttribute("href");

                return {
                    title,
                    star,
                    price,
                    stock,
                    link,
                }
            })
        })

        all_Books.push(...books);
        console.log(`Books on page ${currPage}: `, books);
        currPage++;

    }


    fs.writeFileSync("books.json",JSON.stringify(all_Books,null,2));
    console.log('Data saved to books.json');

    await browser.close();
}

scrape();