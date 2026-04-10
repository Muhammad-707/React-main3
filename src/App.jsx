
import Com1 from "./components/com(1)"
import Com2 from "./components/com(2)"
import Com3 from "./components/com(3)"
import Com4 from "./components/com(4)"
import Com5 from "./components/com(5)"
import Com6 from "./components/com(6)"
import Com7 from "./components/com(7)"

import img1 from './assets/soc.png'
import img2 from './assets/pin (5) 1.png'
import img3 from './assets/call (39) 1.png'
import img4 from './assets/Narko.Net.png'
import img5 from './assets/Group (2).png'
import img6 from './assets/IMG.png'
import img7 from './assets/Group 3.png'
import img8 from './assets/Group 4.png'
import img9 from './assets/brain 1.png'
import img10 from './assets/patient 1.png'
import img11 from './assets/drop-counter 1.png'
import img12 from './assets/review 1.png'
import img13 from './assets/IMG (1).png'
import img14 from './assets/5a3855d889a208 1.png'
import img15 from './assets/5a3855d889a208 1 (1).png'
import img16 from './assets/5a3855d889a208 1 (2).png'
import img17 from './assets/4.png'
import img18 from './assets/patient 2.png'
import img19 from './assets/drugs 2.png'
import img20 from './assets/doctor 1.png'
import img21 from './assets/doctor (1) 1.png'
import img22 from './assets/doctor (2) 1.png'
import img23 from './assets/brain 2.png'
import img24 from './assets/Group 5.png'
import img25 from './assets/Group 8.png'
import img26 from './assets/SLIDER.png'
import img27 from './assets/Rectangle 17 (1).png'
import img28 from './assets/img (2).png'
import img29 from './assets/Rectangle 27 (3).png'
import img30 from './assets/Rectangle 27.png'
import img31 from './assets/Rectangle 27 (1).png'
import img32 from './assets/Rectangle 27 (2).png'
import img33 from './assets/Rectangle 28.png'
import img34 from './assets/Rectangle 9 (2).png'
import img35 from './assets/Rectangle 9 (1).png'
import img36 from './assets/Rectangle 9.png'
import img37 from './assets/icon (1).png'
import img38 from './assets/icon (2).png'
import img39 from './assets/icon (3).png'
import img40 from './assets/soc (1).png'
import img41 from './assets/Rectangle 35.png'
import img42 from './assets/arrow 1.png'
import img43 from './assets/but.png'
import img44 from './assets/7.png'
import img45 from './assets/user (38) 1.png'
import img46 from './assets/call (39) 2.png'
import img47 from './assets/placeholder-filled-point (23) 1.png'



export default function App() {
  return (
    <>
      <div className="top">
        <div className="t1">
          <img src={img1} alt="" />
          <div className="t1-1" style={{ display: 'flex', alignItems: 'baseline', gap: '30px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img src={img2} alt="" />
              <p>Краснодарский край, г.Сочи, Северная, 6</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', flexDirection: 'column', rowGap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img src={img3} alt="" />
                  <p style={{ color: '#4CAF50' }}>+7 (862) 225-73-29</p>
                </div>
                <p>+800 (225)-73-29</p>
              </div>
              <p style={{ color: '#4CAF50' }}>Звонок бесплатный и анонимный</p>
            </div>
          </div>
        </div>
        <div className="t2">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', width: '100%' }}>
            <img src={img4} alt="" />
            <select>
              <option>Алкоголизм</option>
              <option>Алкоголизм</option>
              <option>Алкоголизм</option>
              <option>Алкоголизм</option>
              <option>Алкоголизм</option>
            </select>
            <select>
              <option>Наркомания</option>
              <option>Наркомания</option>
              <option>Наркомания</option>
              <option>Наркомания</option>
              <option>Наркомания</option>
            </select>
            <select>
              <option>Другие зависимости</option>
              <option>Другие зависимости</option>
              <option>Другие зависимости</option>
              <option>Другие зависимости</option>
              <option>Другие зависимости</option>
            </select>
            <select>
              <option>Клиника</option>
              <option>Клиника</option>
              <option>Клиника</option>
              <option>Клиника</option>
              <option>Клиника</option>
            </select>
            <select>
              <option>Статьи</option>
              <option>Статьи</option>
              <option>Статьи</option>
              <option>Статьи</option>
              <option>Статьи</option>
            </select>
            <select>
              <option>Контакты</option>
              <option>Контакты</option>
              <option>Контакты</option>
              <option>Контакты</option>
              <option>Контакты</option>
            </select>
          </div>
          <div style={{ textAlign: 'center', backgroundColor: '#4CAF50', color: 'white', width: '124px', height: '94px', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', rowGap: '10px', borderTopRightRadius: '20px', borderBottomRightRadius: '20px', padding: '0 10px' }}>
            <img src={img5} alt="" />
            <p>Версия для <br /> слабовидящих</p>
          </div>
        </div>

        <div className="t5">
          <h1 style={{ textAlign: 'center', fontSize: '45px', marginBottom: '50px' }}>Основные направления клиники</h1>
          <div style={{ display: 'flex', textAlign: 'center' }}>
            <Com2 img={img7} h2="Алкоголизм" p="методы, направленные на избавление наркозависимого от физической и психологической тяги к наркотикам, а также на уменьшение " />
            <Com2 img={img8} h2="Наркотическая зависимость" p="методы, направленные на избавление наркозависимого от физической и психологической тяги к наркотикам, а также на уменьшение " />
            <Com2 imgStyle={{ boxShadow: '0 0 15px lightgray', backgroundColor: 'white', padding: '13px', borderRadius: '15px', marginTop: '15px', marginBottom: '15px' }} img={img9} h2="Созависимость" p="методы, направленные на избавление наркозависимого от физической и психологической тяги к наркотикам, а также на уменьшение " />
          </div>
        </div>

        <div className='t3'>
          <div style={{ display: 'flex', flexDirection: 'column', rowGap: '20px' }}>
            <h1 style={{ fontSize: '50px' }}>Семь круглосуточных <br /> бригад</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <p>Выезд в течении</p>
              <p style={{ color: '#00ACB1' }}>20 минут</p>
            </div>
            <button style={{ backgroundColor: '#4CAF50', color: 'white', width: '200px', padding: '15px', border: 'none', borderRadius: '20px' }}>Вызов нарколога на дом</button>
          </div>
          <div>
            <img className="i7" style={{ position: 'absolute', margin: '95px 0 0 70px' }} src={img44} alt="" />
            <img style={{ width: '500px' }} src={img6} alt="" />
          </div>
        </div>

        <div className='t4'>
          <div style={{ display: 'flex', justifyContent: 'space-evenly', alignItems: 'center', paddingTop: '140px' }}>
            <Com1 img={img10} h1="3500" p="Вылечено пациентов" />
            <Com1 img={img11} h1="541" p="Поставлено капельниц" />
            <Com1 img={img12} h1="40" p="Негативных отзывов" />
          </div>
        </div>
      </div>

      <div className="main1">
        <div>
          <img src={img13} alt="" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', rowGap: '20px' }}>
          <h1 style={{ fontSize: '45px' }}>О нашей компании</h1>
          <p style={{ color: '#8B8B8B', padding: '0 190px 0 0' }}>методы, направленные на избавление наркозависимого от физической и психологической тяги к наркотикам, а также на уменьшение методы, направленные на избавление наркозависимого от физической и психологической тяги к наркотикам, а также на уменьшение методы, направленные на избавление наркозависимого от физической и психологической тяги к наркотикам, а также на уменьшение </p>
          <button style={{ backgroundColor: '#4CAF50', color: 'white', width: '200px', padding: '16px 0', border: 'none', borderRadius: '20px' }}>Консультация</button>
        </div>
      </div>

      <div className="main2">
        <h1 style={{ fontSize: '45px', marginBottom: '10px' }}>Наши доктора</h1>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '60px' }}>
          <Com3 imgStyle={{ backgroundColor: '#E0E0E0', padding: '10px', borderRadius: "20px" }} img={img14} h2="Евгения Роял" p="Врач кандидатских  наук  и технологий" />
          <Com3 imgStyle={{ backgroundColor: '#D7DEE6', padding: '10px', borderRadius: "20px" }} img={img15} h2="Евгения Роял" p="Врач кандидатских  наук  и технологий" />
          <Com3 imgStyle={{ backgroundColor: '#ECECEC', padding: '10px', borderRadius: "20px" }} img={img16} h2="Евгения Роял" p="Врач кандидатских  наук  и технологий" />
          <Com3 imgStyle={{ backgroundColor: '#D0E2EC', padding: '10px', borderRadius: "20px" }} img={img14} h2="Евгения Роял" p="Врач кандидатских  наук  и технологий" />
        </div>
        <button style={{ backgroundColor: '#4CAF50', color: 'white', width: '200px', padding: '16px 0', border: 'none', borderRadius: '20px' }}>Врачи</button>
      </div>

      <div className="main3">
        <h1 style={{ fontSize: '45px' }}>Анонимная наркологическая клиника <br /> в Сочи: преимущества обращения к нам</h1>
        <div style={{ color: '#8B8B8B', display: 'flex', flexDirection: 'column', rowGap: '20px' }}>
          <p style={{ margin: '20px 0' }}>Мы предлагаем комплексную реабилитацию наркоманов и алкоголиков:</p>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <img src={img17} alt="" />
            <p>если вам нужна профессиональная помощь, обращайтесь к нам. Штат клиники состоит из опытных <br /> узкоквалифицированных медиков — с вами будут работать неврологи и психологи, наркологи и психиатры;</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <img src={img17} alt="" />
            <p>мы оказываем широкий спектр услуг, начиная от лечения на дому (кодирование, капельницы и прочие услуги), <br /> заканчивая комплексной реабилитацией в стационаре;</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <img src={img17} alt="" />
            <p>гарантируем полную анонимность. Вы можете быть уверены, что мы сохраним полную конфиденциальность данных, <br /> полученных от вас в ходе диагностики и лечения;</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <img src={img17} alt="" />
            <p>используем самые современные методики, доказавшие свою эффективность, и лучшие препараты. Большой выбор <br /> методик и медикаментов позволяет нам подобрать индивидуальный план лечения для каждого пациента с учетом <br /> особенностей его организма, выраженности зависимости, замотивированности и так далее.</p>
          </div>
        </div>
      </div>

      <div className="main4">
        <div className="m4">
          <h1 style={{ fontSize: '45px', color: 'white' , textAlign:'center', marginBottom:'30px'}}>Наши услуги</h1>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Com4 img={img18} h3="Вывод из запоя" p="начиная от лечения на дому (кодирование, капельницы и прочие услуги)" />
            <Com4 img={img19} h3="Реабилитация" p="начиная от лечения на дому (кодирование, капельницы и прочие услуги)" />
            <Com4 img={img20} h3="Вызов педиатра" p="начиная от лечения на дому (кодирование, капельницы и прочие услуги)" />
          </div>
          <div className="m4-1" style={{ display: 'flex', justifyContent: 'space-between', marginTop:'50px'}}>
            <Com4 img={img21} h3="Вызов терапевта" p="начиная от лечения на дому (кодирование, капельницы и прочие услуги)" />
            <Com4 img={img22} h3="Вызов невролога" p="начиная от лечения на дому (кодирование, капельницы и прочие услуги)" />
            <Com4 img={img23} h3="Кодирование" p="начиная от лечения на дому (кодирование, капельницы и прочие услуги)" />
          </div>
        </div>
      </div>

      <div className="main5">
        <div className="m5-1">
          <h1 style={{fontSize:'45px', textAlign:'center', marginBottom:'30px'}}>Что говорят наши клиенты</h1>
        <div className="m5">
          <img src={img24} alt="" />
          <div style={{display:'flex', alignItems:'center', gap:'20px'}}>
          <Com5 img={img27} h3="Тарас Великий" p="слесарь" about="Далеко не всем удается бросить самостоятельно курить. О том, чтобы отказаться от наркотической или алкогольной зависимости без помощи профессионалов, и вовсе говорить не приходится. Но стоит ли оставаться один на один с проблемой, если есть те, кто способен вам помочь."/>
          <Com5 img={img27} h3="Тарас Великий" p="слесарь" about="Далеко не всем удается бросить самостоятельно курить. О том, чтобы отказаться от наркотической или алкогольной зависимости без помощи профессионалов, и вовсе говорить не приходится. Но стоит ли оставаться один на один с проблемой, если есть те, кто способен вам помочь."/>
          </div>
          <img src={img25} alt="" />
        </div>
        <img style={{margin:'30px 0 0 525px'}} src={img26} alt="" />
        </div>
      </div>

      <div className="main6">
        <h1 style={{fontSize:'45px', textAlign:'center', marginBottom:'30px'}}>Лицензии</h1>
          <img className="img28" src={img28} alt="" />
      </div>

      <div className="main7">
        <h1 style={{fontSize:'45px', marginBottom:'30px', textAlign:'center'}}>Наши услуги</h1>
        <div className="m7">
          <img style={{boxShadow:'0 0 10px lightgray', borderRadius:'50%'}} src={img24} alt="" />
          <div className="m7-1" style={{display:'flex', alignItems:'center', gap:'20px'}}>
          <Com6 p="4 500 руб" img={img29} h3="Вывод из запоя на дому"/>
          <Com6 p="5 600 руб" img={img30} h3="Стационар с питанием и лечением"/>
          <Com6 p="2 000 руб" img={img31} h3="Алкогольная кодировка «Аквилонг»"/>
          <Com6 p="4 500 руб" img={img32} h3="Плазмаферез (очистка крови)"/>
          </div>
          <img style={{boxShadow:'0 0 10px lightgray', borderRadius:'50%'}} src={img25} alt="" />
        </div>
        <img style={{margin:'30px 0 0 525px',boxShadow:'0 0 10px lightgray',}} src={img26} alt="" />
      </div>

      <div className="main8">
        <div className="m8">
        <img className="img33" style={{position:'absolute', margin:'-220px 550px 0 0', width:'480px'}} src={img33} alt="" />
          <div style={{paddingRight:'40px'}}>
          <h1 style={{fontSize:'45px',paddingBottom:'5px'}}>Кому нужна помощь?</h1>
          <p>Мы будем рады помочь Вам!</p>
          </div>

          <div style={{border:'1px solid white',width:'460px', padding:'12px 30px',borderRadius:'20px', display:'flex', justifyContent:'space-between',alignItems:'center'}}>
            <input type="text" placeholder="Ваше имя"/>
            <img src={img45} alt="" />
          </div>
          <div style={{border:'1px solid white',width:'460px', padding:'12px 30px',borderRadius:'20px', display:'flex', justifyContent:'space-between',alignItems:'center'}}>
            <input type="text" placeholder="Номер телефона"/>
            <img src={img46} alt="" />
          </div>
          <div style={{border:'1px solid white',width:'460px', padding:'12px 30px',borderRadius:'20px', display:'flex', justifyContent:'space-between',alignItems:'center'}}>
            <input type="text" placeholder="Город"/>
            <img src={img47} alt="" />
          </div>
          <textarea style={{border:'1px solid white',width:'460px', padding:'12px 30px',borderRadius:'20px', display:'flex', justifyContent:'space-between',alignItems:'center'}} placeholder="От чего лечить?"></textarea>
          <button>Отправить</button>
        </div>
      </div>

      <div className="main9">
        <h1 style={{fontSize:'45px', marginBottom:'30px', textAlign:'center'}}>Наши статьи</h1>
        <div className="m9">
          <img style={{boxShadow:'0 0 10px lightgray', borderRadius:'50%'}} src={img24} alt="" />
          <div style={{display:'flex', alignItems:'center', gap:'20px'}}>
          <Com7 img={img34} h3="Алкоголизм"  />
          <Com7 img={img35} h3="Наркотическая зависимость"  />
          <Com7 img={img36} h3="Созависимость"  />
          </div>
          <img style={{boxShadow:'0 0 10px lightgray', borderRadius:'50%'}} src={img25} alt="" />
        </div>
        <img style={{margin:'30px 0 0 525px',boxShadow:'0 0 10px lightgray',}} src={img26} alt="" />
      </div>

      <div className="main10">
        <div className="m10-1">
          <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
            <img src={img37} alt="" />
            <p>Краснодарский край, г.Сочи, Северная, 6</p>
          </div>
          <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
            <img src={img38} alt="" />
            <p>narko.net@gmail</p>
          </div>
          <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
            <img src={img39} alt="" />
            <p>+7 (862) 225-73-29</p>
            <p>+800 (225)-73-29</p>
          </div>
        </div>
        <div className="m10-2">
          <div style={{display:'flex', flexDirection:'column', rowGap:'10px'}}>
            <img src={img4} alt="" />
            <p>Вывод из запоя и вывод из <br /> запоя на дому rодирование <br /> от алкоголизма кодирование <br /> по методу Довженко</p>
            <img src={img40} alt="" />
          </div>
          <div style={{display:'flex', flexDirection:'column', rowGap:'10px'}}>
            <h2>Алкоголизм</h2>
            <p>Вывод из запоя</p>
            <p>Вывод из запоя на дому</p>
            <p>Кодирование от алкоголизма</p>
            <p>Кодирование по методу <br /> Довженко</p>
            <p>Кодирование препаратом <br /> «Торпеда»</p>
            <p>Вшивание ампулы от <br /> алкоголизма</p>
            <p>Лечение алкоголизма</p>
            <p>Анонимная помощь <br /> наркоманам</p>
            <p>Кодирование по методу <br /> Довженко</p>
          </div>
          <div style={{display:'flex', flexDirection:'column', rowGap:'10px'}}>
            <h2>Наркомания</h2>
            <p>Помощь при наркомании</p>
            <p>Виды</p>
            <p>Лечение</p>
            <h2>Другие зависимости</h2>
            <p>Созависимость</p>
            <p>Игромания</p>
            <p>Лечение лудомании</p>
            <p>Лечение зависимостей <br /> гипнозом</p>
          </div>
          <div style={{display:'flex', flexDirection:'column', rowGap:'10px'}}>
            <h2>Клиника</h2>
            <p>Врачи</p>
            <p>Палаты</p>
            <p>Лицензии</p>
            <p>Процедура приема <br /> в клинику</p>
          </div>
          <div style={{display:'flex', flexDirection:'column', rowGap:'10px'}}>
            <h2>Статьи</h2>
            <h2>Контакты</h2>
          </div>
        </div>
        <hr />
        <div className="m10-3">
          <p>Narko.Net 2021 © Все права защищены</p>
          <p>Политика конфиденциальности</p>
        </div>
      </div>
    </>
  )
}
