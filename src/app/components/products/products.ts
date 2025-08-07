import { Component } from '@angular/core';
import { Iproduct } from '../../models/iproduct';
import { CommonModule } from '@angular/common';
import { ICategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class Products {
  products: Iproduct[];
  select: number = 0;
  categories: ICategory[];
  totalOrder: number = 0;

  constructor() {
    this.products = [
      {
        id: 100,
        name: 'dell',
        price: 20000,
        quantity: 12,
        imgUrl: 'https://cdn.mos.cms.futurecdn.net/2tUFbYZE9swbpVoCKsTRia.jpg',
        catId: 1,
      },
      {
        id: 500,
        name: 'Mobile',
        price: 9000,
        quantity: 5,
        imgUrl:
          'https://i5.walmartimages.com/asr/5d3261f8-e96f-4da1-a1c7-7d99398cb1f8.41bdd9bd2f238a9bf5288f026e4131a2.jpeg',
        catId: 2,
      },
      {
        id: 800,
        name: 'Tablet',
        price: 10000,
        quantity: 2,
        imgUrl:
          'https://tv-it.com/storage/screenshot-2022-04-25-at-14-18-31-tab-p12-pro-premium-tablet-with-12-6-2k-amoled-display-lenovo-us.webp',
        catId: 3,
      },
      {
        id: 1200,
        name: 'playstation',
        price: 8000,
        quantity: 2,
        imgUrl:
          'https://i5.walmartimages.com/seo/TEC-New-Sony-PlayStation-4-PS4-1TB-Slim-Gaming-Console_8811d97e-4db6-4e84-b807-0a548882a2ba.f2a8debd53d2f1e4382822818f24f4e5.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF',
        catId: 4,
      },
      {
        id: 200,
        name: 'laptop',
        price: 25000,
        quantity: 2,
        imgUrl:
          'https://i.pcmag.com/imagery/reviews/07f8FmuWzIKHir2YRAXsK7G-1..v1716757237.jpg',
        catId: 1,
      },
      {
        id: 500,
        name: 'Mobile',
        price: 15000,
        quantity: 3,
        imgUrl:
          'https://5.imimg.com/data5/SELLER/Default/2022/5/FZ/AR/OQ/138319557/redmi-note-7-4gb-64gb-mobile-phone.jpg',
        catId: 2,
      },

      {
        id: 1100,
        name: 'Tablet',
        price: 200000,
        quantity: 2,
        imgUrl:
          'https://jomla.ae/_next/image/?url=https%3A%2F%2Fwp.jomla.ae%2Fwp-content%2Fuploads%2F2023%2F12%2F100000358897_1.jpeg&w=3840&q=75',
        catId: 3,
      },

      {
        id: 1200,
        name: 'playstation',
        price: 30000,
        quantity: 2,
        imgUrl:
          'https://btech.com/media/catalog/product/cache/8e279240a6612e9579d3be696bac1c07/6/1/61jbcra_7gl._sl1500__1.jpg',
        catId: 4,
      },

      {
        id: 300,
        name: 'hp',
        price: 20000,
        quantity: 3,
        imgUrl:
          'https://i.pcmag.com/imagery/reviews/01CohXcLxzuEYPC6ezTBwtJ-1.fit_lim.size_919x518.v1742399673.jpg',
        catId: 1,
      },

      {
        id: 600,
        name: 'Mobile',
        price: 200000,
        quantity: 5,
        imgUrl:
          'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKj6Axyi6D7ZJtRQCoPhOQbHj2M6rekp7yKGUAlTbAeET26dPdjgTnUqVrUX7--W_n9k8&usqp=CAU',
        catId: 2,
      },

      {
        id: 900,
        name: 'Tablet',
        price: 200000,
        quantity: 2,
        imgUrl:
          'https://p1-ofp.static.pub//fes/cms/2024/05/24/l00v181zmokewobpvy9j8uw8pw9wnl135377.png',
        catId: 3,
      },
      {
        id: 1200,
        name: 'playstation',
        price: 30000,
        quantity: 2,
        imgUrl:
          'https://bazzarry-s3-bucket-prod.s3.me-south-1.amazonaws.com/media/mf_webp/png/media/catalog/product/1/0/1000010401.webp?width=50&store=ar&image-type=small_image',
        catId: 4,
      },
      {
        id: 400,
        name: 'hp',
        price: 150000,
        quantity: 4,
        imgUrl:
          'https://i.pcmag.com/imagery/reviews/04CufB3emFskUertKlTPmdI-1.fit_lim.size_919x518.v1735594586.jpg',
        catId: 1,
      },

      {
        id: 700,
        name: 'Mobile ',
        price: 140000,
        quantity: 2,
        imgUrl:
          'https://shop.orange.eg/content/images/thumbs/0011674_iphone-16_550.jpeg',
        catId: 2,
      },

      {
        id: 1000,
        name: 'Tablet',
        price: 12000,
        quantity: 2,
        imgUrl:
          'https://aws-obg-image-lb-4.tcl.com/content/dam/brandsite/region/global/products/tablets/tcl-nxtpaper-14/id/1.png?t=1721272443153&w=800',
        catId: 3,
      },

      {
        id: 1300,
        name: 'playstation',
        price: 10000,
        quantity: 2,
        imgUrl: 'https://m.media-amazon.com/images/I/71v7RDRYBTL.jpg',
        catId: 4,
      },
    ];
    this.categories = [
      { id: 0, name: 'All Products' },
      { id: 1, name: 'laptop' },
      { id: 2, name: 'mobile' },
      { id: 3, name: 'Tablet' },
      { id: 4, name: 'playstation' },
    ];
  }

  buy(count: string, price: number) {
    this.totalOrder += +count * price;
  }

  trackitem(index: number, item: Iproduct) {
    return item.id;
  }
}
