# Pharmacy website

## Put it online (GitHub Pages)
1. Create a new **public** repository on github.com.
2. Unzip this folder. On the repository page choose **Add file > Upload files**, drag in everything *inside* the folder, then **Commit changes**.
3. Go to **Settings > Pages**. Source: **Deploy from a branch**, branch **main**, folder **/(root)**, then **Save**.
4. After a few minutes the site is at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

## Make it yours
- Edit `config.js` for name, address, phone, WhatsApp and pharmacist details. All values there are placeholders.
- Put your photos in `images/` and update the file names in `config.js`.

## Update products
Edit `data/products.csv` (or upload a new one with the same name). The site updates after GitHub republishes, usually within a few minutes.

The table shows every column in your file, with the headers from its first row, so name and order them as you like. A `Category` column adds a filter, and an `Image` column (file names from `images/`, case sensitive) shows photos. Only the first sheet of an Excel file is read.

**To use Excel instead:** save the sheet as `data/products.xlsx` (products on the first sheet) and set `dataFile: "data/products.xlsx"` in `config.js`. Save CSV files as "CSV UTF-8".

## Good to know
- Preview through GitHub Pages or a local server (`python -m http.server`). Double-clicking the HTML file will not load products.
- The Excel/CSV reader (SheetJS) loads from cdn.sheetjs.com, so the products page needs internet.
- Size: keep photos under about 300 KB each. GitHub's browser upload allows 25 MB per file. Old file versions stay in repository history and count towards its size.
- Everything here is public. Do not put customer data, cost prices or supplier details in the product file.
- Check your local rules on advertising medicines online before listing prescription drugs.
