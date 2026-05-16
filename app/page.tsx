"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

type SlideItem = {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
};

type PriceItem = {
  readonly name: string;
  readonly desc: string;
  readonly price: string;
};

const slides: readonly SlideItem[] = [
  {
    src: "/assets/interior-reception.jpg",
    alt: "高端宠物洗护店前台接待区，木质与暖光风格",
    caption: "前台接待区：温暖木饰面与柔和灯光"
  },
  {
    src: "/assets/interior-wash.jpg",
    alt: "高端宠物洗护店专业洗护区，干湿分离和玻璃隔断",
    caption: "专业洗护区：干湿分离，通透明亮"
  },
  {
    src: "/assets/interior-catspa.jpg",
    alt: "高端宠物门店猫咪护理专区，安静独立空间",
    caption: "猫咪护理区：独立安静，低刺激环境"
  }
] as const;

const priceItems: readonly PriceItem[] = [
  { name: "小型犬基础洗护", desc: "如比熊、泰迪、博美", price: "¥98" },
  { name: "中型犬基础洗护", desc: "如柯基、柴犬、边牧", price: "¥138" },
  { name: "大型犬深度洗护", desc: "如金毛、拉布拉多、萨摩耶", price: "¥188" },
  { name: "猫咪洗护护理", desc: "含去油清洁与吹整", price: "¥128" },
  { name: "精修造型套餐", desc: "洗护 + 精修造型", price: "¥198 起" },
  { name: "换毛季强化除毛", desc: "底绒梳通 + 顺滑护理", price: "¥168" },
  { name: "药浴舒缓护理", desc: "敏感肌专用，温和修护", price: "¥158" },
  { name: "上门接送服务", desc: "3 公里内往返接送", price: "¥39 起" }
] as const;

export default function Home() {
  const [envIndex, setEnvIndex] = useState<number>(0);
  const [priceIndex, setPriceIndex] = useState<number>(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const priceTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setEnvIndex((prev) => (prev + 1) % slides.length);
    }, 3800);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (priceTimerRef.current) {
        clearInterval(priceTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    priceTimerRef.current = setInterval(() => {
      setPriceIndex((prev) => (prev + 1) % priceItems.length);
    }, 2800);
    return () => {
      if (priceTimerRef.current) {
        clearInterval(priceTimerRef.current);
      }
    };
  }, []);

  const handleDotClick = (index: number) => {
    setEnvIndex(index);
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    timerRef.current = setInterval(() => {
      setEnvIndex((prev) => (prev + 1) % slides.length);
    }, 3800);
  };

  const handlePriceDotClick = (index: number) => {
    setPriceIndex(index);
    if (priceTimerRef.current) {
      clearInterval(priceTimerRef.current);
    }
    priceTimerRef.current = setInterval(() => {
      setPriceIndex((prev) => (prev + 1) % priceItems.length);
    }, 2800);
  };

  return (
    <>
      <header className={styles.container}>
        <div className={`${styles.nav} ${styles.reveal}`}>
          <div className={styles.brand}>
            <div className={styles.paw}>🐾</div>汪喵泡泡 Pet Spa
          </div>
          <nav>
            <a href="#services">服务</a>
            <a href="#price">价格</a>
            <a href="#environment">环境</a>
            <a href="#process">流程</a>
            <a href="#contact">联系</a>
          </nav>
        </div>
      </header>

      <main className={styles.container}>
        <section className={styles.hero}>
          <div className={`${styles.reveal} ${styles.delay1}`}>
            <h1>把洗澡变成宠物的一场小度假</h1>
            <p>
              我们提供温和洗护、品种精修、皮毛护理和除毛养护服务，让每一位毛孩子都能舒舒服服、香香软软地回家。
            </p>
            <div className={styles.ctaRow}>
              <a className={`${styles.btn} ${styles.btnPrimary}`} href="#contact">
                立即预约
              </a>
              <a className={`${styles.btn} ${styles.btnSecondary}`} href="tel:021-88886666">
                电话咨询
              </a>
            </div>
            <form className={styles.bookingForm} aria-label="预约信息">
              <h3>预约信息</h3>
              <div className={styles.formGrid}>
                <label>
                  姓名
                  <input type="text" name="name" placeholder="请输入姓名" />
                </label>
                <label>
                  电话
                  <input type="tel" name="phone" placeholder="请输入联系电话" />
                </label>
                <label>
                  时间
                  <input type="datetime-local" name="time" />
                </label>
                <label>
                  宠物类型
                  <select name="petType" defaultValue="">
                    <option value="" disabled>
                      请选择宠物类型
                    </option>
                    <option value="dog">狗狗</option>
                    <option value="cat">猫咪</option>
                    <option value="other">其他</option>
                  </select>
                </label>
                <label>
                  服务类型
                  <select name="serviceType" defaultValue="">
                    <option value="" disabled>
                      请选择服务类型
                    </option>
                    <option value="basic">基础洗护</option>
                    <option value="grooming">造型精修</option>
                    <option value="deepcare">深层护理</option>
                    <option value="deshedding">换毛季除毛</option>
                  </select>
                </label>
                <label className={styles.fullWidth}>
                  备注
                  <textarea name="note" rows={3} placeholder="如宠物品种、体型、特殊需求" />
                </label>
              </div>
              <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
                提交预约
              </button>
            </form>
          </div>

          <aside className={`${styles.heroCard} ${styles.reveal} ${styles.delay2}`}>
            <div className={styles.badge}>今日特惠</div>
            <h3>新客洗护 8 折</h3>
            <p>首次到店享受基础洗护优惠，赠送爪垫护理一次。活动截止到本月最后一天。</p>
          </aside>
        </section>

        <section id="services" className={`${styles.reveal} ${styles.delay1}`}>
          <h2 className={styles.sectionTitle}>热门服务</h2>
          <div className={styles.cards}>
            <article className={styles.card}>
              <h4>基础洗护</h4>
              <p>清洁、吹干、梳毛、耳道清洁、指甲修整。</p>
            </article>
            <article className={styles.card}>
              <h4>造型精修</h4>
              <p>按犬种或个性需求定制修剪，拍照更上镜。</p>
            </article>
            <article className={styles.card}>
              <h4>深层护理</h4>
              <p>皮毛滋养、去异味护理、敏感肌温和方案。</p>
            </article>
            <article className={styles.card}>
              <h4>换毛季除毛</h4>
              <p>高效去底绒，减少掉毛和打结困扰。</p>
            </article>
          </div>
        </section>

        <section id="price" className={`${styles.reveal} ${styles.delay2}`}>
          <h2 className={styles.sectionTitle}>套餐价格</h2>
          <div className={styles.priceWrap} aria-label="套餐轮播">
            <div
              className={styles.priceTrack}
              style={{ transform: `translateX(-${priceIndex * 100}%)` }}
            >
              {priceItems.map((item) => (
                <article className={styles.priceSlide} key={item.name}>
                  <h4>{item.name}</h4>
                  <p>{item.desc}</p>
                  <div className={styles.price}>{item.price}</div>
                </article>
              ))}
            </div>
            <div className={styles.priceDots} aria-label="价格轮播切换">
              {priceItems.map((item, i) => (
                <button
                  type="button"
                  key={item.name}
                  className={`${styles.priceDot} ${i === priceIndex ? styles.active : ""}`.trim()}
                  aria-label={`查看第${i + 1}个套餐`}
                  onClick={() => handlePriceDotClick(i)}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="environment" className={`${styles.reveal} ${styles.delay2}`}>
          <h2 className={styles.sectionTitle}>店内环境</h2>
          <div className={styles.envWrap} aria-label="店内环境轮播图">
            <div
              className={styles.envTrack}
              style={{ transform: `translateX(-${envIndex * 100}%)` }}
            >
              {slides.map((slide) => (
                <figure className={styles.envSlide} key={slide.src}>
                  <img src={slide.src} alt={slide.alt} />
                  <figcaption className={styles.envCaption}>{slide.caption}</figcaption>
                </figure>
              ))}
            </div>
            <div className={styles.envDots} aria-label="轮播切换按钮">
              {slides.map((slide, i) => (
                <button
                  type="button"
                  key={slide.src}
                  className={`${styles.envDot} ${i === envIndex ? styles.active : ""}`.trim()}
                  aria-label={`查看第${i + 1}张`}
                  onClick={() => handleDotClick(i)}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="process" className={`${styles.reveal} ${styles.delay3}`}>
          <h2 className={styles.sectionTitle}>服务流程</h2>
          <div className={styles.flow}>
            <div className={styles.step}>
              <span>1</span>
              <h4>到店检查</h4>
              <p>确认毛发状态、皮肤情况与服务需求。</p>
            </div>
            <div className={styles.step}>
              <span>2</span>
              <h4>温和清洁</h4>
              <p>根据体型和肤质选择适合洗护产品。</p>
            </div>
            <div className={styles.step}>
              <span>3</span>
              <h4>吹整修护</h4>
              <p>分区吹干梳理，进行耳部与爪部护理。</p>
            </div>
            <div className={styles.step}>
              <span>4</span>
              <h4>交付回访</h4>
              <p>完成后拍照确认，并给出居家养护建议。</p>
            </div>
          </div>
        </section>

        <section id="contact" className={`${styles.contact} ${styles.reveal} ${styles.delay2}`}>
          <div className={styles.panel}>
            <h3>门店信息</h3>
            <p>地址：上海市宜川路街道陕西北路 1620 号</p>
            <p>营业时间：10:00 - 20:30（周一至周日）</p>
            <p>电话：021-88886666</p>
          </div>
          <div className={styles.panel}>
            <h3>预约提示</h3>
            <p>周末建议提前 1-2 天预约，换毛季高峰建议提前 3 天。</p>
            <p>首次到店可携带宠物疫苗记录，便于建立护理档案。</p>
          </div>
          <div className={styles.mapPanel}>
            <h3>门店地图标记</h3>
            <div className={styles.petMap} aria-label="门店地图标记">
              <iframe
                title="门店真实位置地图"
                loading="lazy"
                src="https://www.openstreetmap.org/export/embed.html?bbox=121.433581%2C31.241401%2C121.441581%2C31.247401&layer=mapnik&marker=31.244401%2C121.437581"
              />
              <div className={styles.marker}>
                <div className={styles.paw}>🐾</div>
              </div>
              <div className={styles.mapLabel}>汪喵泡泡 Pet Spa</div>
              <p className={styles.mapNote}>
                真实地图定位：31.244401, 121.437581（陕西北路普陀段）
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>© 2026 汪喵泡泡 Pet Spa · 宠物洗护与美容服务</footer>
    </>
  );
}
