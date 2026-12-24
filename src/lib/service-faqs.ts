interface FAQ {
  question: string;
  answer: string;
}

interface ServiceFAQs {
  faqs: FAQ[];
  faqsEn: FAQ[];
}

export const SERVICE_FAQS: Record<string, ServiceFAQs> = {
  "condiciones-cronicas": {
    "faqs": [
      {
        "question": "¿Cada cuánto debo hacerme exámenes de control?",
        "answer": "Depende de tu condición; por lo general cada 3 a 6 meses para diabetes, presión o colesterol. Te damos un plan de seguimiento personalizado."
      },
      {
        "question": "¿Tengo que sacar cita para mi control de diabetes o presión?",
        "answer": "No. Puede venir a la Fondren cualquier día entre 9 AM y 9 PM para su control; si quiere una hora fija para sus revisiones, llámenos y se la apartamos."
      },
      {
        "question": "¿Puedo llevar mi control crónico sin seguro médico?",
        "answer": "Sí. Sus consultas de seguimiento y los análisis de control se pagan directamente, con precios que le decimos antes, sin seguro."
      },
      {
        "question": "¿Tienen laboratorio y cuándo salen los resultados?",
        "answer": "Sí. El laboratorio está en la clínica y los resultados salen el mismo día. Te los explicamos en español junto con el plan a seguir."
      },
      {
        "question": "¿Hacen el examen de inmigración I-693 y el examen DOT?",
        "answer": "Sí. El I-693 lo hace un Civil Surgeon autorizado por USCIS, con resultados el mismo día, y el examen DOT se hace sin cita para la licencia comercial."
      }
    ],
    "faqsEn": [
      {
        "question": "How often should I get control labs?",
        "answer": "It depends on your condition; usually every 3 to 6 months for diabetes, blood pressure or cholesterol. We give you a personalized follow-up plan."
      },
      {
        "question": "Do I need to book my diabetes or blood pressure check?",
        "answer": "No. You can come to Fondren any day between 9 AM and 9 PM for your check; if you'd like a set time for your follow-ups, call us and we'll hold it."
      },
      {
        "question": "Can I manage a chronic condition without insurance?",
        "answer": "Yes. Follow-up visits and control labs are self-pay, with prices we give you up front, no insurance needed."
      },
      {
        "question": "Do you have a lab, and when are results ready?",
        "answer": "Yes. The lab is at the clinic and results are ready the same day. We explain them to you along with the plan."
      },
      {
        "question": "Do you do the I-693 immigration exam and the DOT physical?",
        "answer": "Yes. The I-693 is done by a USCIS-authorized Civil Surgeon with same-day results, and the DOT physical is done walk-in for a commercial license."
      }
    ]
  },
  "tiroides": {
    "faqs": [
      {
        "question": "¿Qué prueba se usa para revisar la tiroides?",
        "answer": "Usamos principalmente la TSH y, si es necesario, T3 y T4 para evaluar cómo funciona tu tiroides."
      },
      {
        "question": "¿Necesito cita para revisar la tiroides?",
        "answer": "No hace falta: le atendemos sin cita todos los días de 9 AM a 9 PM y, si el médico lo indica, le tomamos la muestra para el perfil tiroideo en la misma visita."
      },
      {
        "question": "¿Cuánto me cuesta la revisión de tiroides si no tengo seguro?",
        "answer": "No pedimos seguro. Le decimos el precio de la consulta y del análisis de tiroides antes de hacerlo, para que no haya sorpresas."
      }
    ],
    "faqsEn": [
      {
        "question": "What test is used to check the thyroid?",
        "answer": "We mainly use TSH and, if needed, T3 and T4 to evaluate how your thyroid is working."
      },
      {
        "question": "Do I need an appointment for a thyroid check?",
        "answer": "No need: we see walk-ins every day from 9 AM to 9 PM and, if the doctor orders it, we draw the sample for the thyroid panel at the same visit."
      },
      {
        "question": "What does a thyroid check cost without insurance?",
        "answer": "We don't ask for insurance. We tell you the price of the visit and the thyroid test before doing them, so there are no surprises."
      }
    ]
  },
  "alergias": {
    "faqs": [
      {
        "question": "¿Tratan alergias en la piel y respiratorias?",
        "answer": "Sí, evaluamos y tratamos alergias respiratorias (rinitis, congestión) y de la piel (ronchas, comezón)."
      },
      {
        "question": "¿Puedo ir sin cita por una alergia?",
        "answer": "Sí. Si tiene estornudos, ronchas o picazón, venga a la Fondren sin cita entre 9 AM y 9 PM, cualquier día de la semana."
      },
      {
        "question": "¿Tratan alergias a pacientes sin seguro?",
        "answer": "Sí. La consulta por alergias es de pago directo y a precio accesible; pregunte el costo en recepción antes de pasar."
      }
    ],
    "faqsEn": [
      {
        "question": "Do you treat both skin and respiratory allergies?",
        "answer": "Yes, we evaluate and treat respiratory allergies (rhinitis, congestion) and skin allergies (hives, itching)."
      },
      {
        "question": "Can I walk in for an allergy?",
        "answer": "Yes. If you have sneezing, hives or itching, come to Fondren without an appointment between 9 AM and 9 PM, any day of the week."
      },
      {
        "question": "Do you treat allergies for patients without insurance?",
        "answer": "Yes. The allergy visit is self-pay and affordably priced; ask about the cost at the front desk before you go in."
      }
    ]
  },
  "enfermedades-respiratorias": {
    "faqs": [
      {
        "question": "¿Hacen prueba de flu y de COVID el mismo día?",
        "answer": "Sí, hacemos pruebas rápidas de influenza y COVID y te damos el resultado y el tratamiento el mismo día."
      },
      {
        "question": "¿Tengo que hacer cita si tengo tos, gripe o fiebre?",
        "answer": "No. Para gripe, tos o fiebre puede llegar directo; atendemos sin cita los siete días, de 9 AM a 9 PM."
      },
      {
        "question": "¿Me atienden por gripe o COVID sin seguro?",
        "answer": "Sí. No necesita seguro para la consulta ni para las pruebas rápidas; le informamos el precio antes."
      }
    ],
    "faqsEn": [
      {
        "question": "Do you test for flu and COVID the same day?",
        "answer": "Yes, we run rapid flu and COVID tests and give you the result and treatment the same day."
      },
      {
        "question": "Do I need an appointment for a cough, flu or fever?",
        "answer": "No. For flu, cough or fever you can come straight in; we take walk-ins seven days a week, 9 AM to 9 PM."
      },
      {
        "question": "Will you see me for flu or COVID without insurance?",
        "answer": "Yes. You don't need insurance for the visit or the rapid tests; we tell you the price beforehand."
      }
    ]
  },
  "examen-fisico-escolar": {
    "faqs": [
      {
        "question": "¿Llenan el formulario de la escuela o el equipo?",
        "answer": "Sí, trae el formulario de tu escuela o equipo deportivo y lo completamos durante la visita."
      },
      {
        "question": "¿Hay que hacer cita para el examen físico de la escuela?",
        "answer": "No. Traiga a su hijo sin cita cualquier día de 9 AM a 9 PM, con el formulario de la escuela o del deporte si se lo pidieron."
      },
      {
        "question": "¿Cuánto cuesta el examen físico escolar sin seguro?",
        "answer": "El examen físico escolar se paga directo, sin seguro, y le damos el precio antes de empezar."
      }
    ],
    "faqsEn": [
      {
        "question": "Do you fill out the school or team form?",
        "answer": "Yes, bring your school or sports-team form and we complete it during the visit."
      },
      {
        "question": "Do I need an appointment for a school physical?",
        "answer": "No. Bring your child in without an appointment any day from 9 AM to 9 PM, with the school or sports form if they gave you one."
      },
      {
        "question": "How much is a school physical without insurance?",
        "answer": "The school physical is self-pay, no insurance needed, and we give you the price before we start."
      }
    ]
  },
  "ginecologia": {
    "faqs": [
          {
                "question": "¿Necesito cita para una consulta ginecológica?",
                "answer": "No. Se atiende sin cita de lunes a domingo, de 9 de la mañana a 9 de la noche. Si prefieres una hora concreta, puedes llamar y reservarla."
          },
          {
                "question": "¿Puedo hacerme el Papanicolaou si estoy menstruando?",
                "answer": "Es mejor esperar. La sangre dificulta la lectura de la muestra y puede obligar a repetirla. Si tienes molestias que no pueden esperar, ven igual y el equipo médico de la clínica decide qué revisar ese día."
          },
          {
                "question": "¿Hacen ultrasonido pélvico en la misma visita?",
                "answer": "Sí, cuando la consulta lo requiere se hace en la clínica durante la visita, sin derivarte a otro sitio. El chequeo completo de la mujer de promociones ya lo incluye."
          },
          {
                "question": "¿Atienden si no tengo seguro médico?",
                "answer": "Sí. No hace falta seguro. Se acepta efectivo, tarjeta de débito y de crédito, y puedes preguntar el costo del servicio antes de la consulta."
          },
          {
                "question": "¿Me puede atender una doctora?",
                "answer": "Sí. En la clínica de la mujer te atiende una doctora hispana que habla tu idioma. Puedes venir sin cita, de lunes a domingo de 9 de la mañana a 9 de la noche, o llamar para agendar tu cita."
          },
          {
                "question": "¿Tienen obstetricia, examen de mama y mamografía?",
                "answer": "Sí. Hay servicio de obstetricia, y la prueba de embarazo y el ultrasonido de embarazo se hacen aquí. El examen de mama (seno) forma parte de la consulta junto con el examen pélvico y el Papanicolaou, y la mamografía la puedes consultar y solicitar en la misma visita; el chequeo de mujer de $79 de promociones trae la orden para mamografía."
          }
    ],
    "faqsEn": [
          {
                "question": "Do I need an appointment for a gynecology visit?",
                "answer": "No. Walk-ins are seen Monday through Sunday, 9 AM to 9 PM. If you prefer a specific time, you can call and reserve one."
          },
          {
                "question": "Can I have a Pap smear while on my period?",
                "answer": "It is better to wait. Blood makes the sample harder to read and may mean repeating it. If you have symptoms that cannot wait, come anyway and the clinic's medical team will decide what to check that day."
          },
          {
                "question": "Do you do pelvic ultrasounds in the same visit?",
                "answer": "Yes. When the visit calls for it, the ultrasound is done at the clinic during the visit, with no referral elsewhere. The complete women's check-up in promotions already includes it."
          },
          {
                "question": "Do you see patients without insurance?",
                "answer": "Yes. No insurance is needed. Cash, debit and credit cards are accepted, and you can ask the cost of the service before your visit."
          },
          {
                "question": "Can a female doctor see me?",
                "answer": "Yes. At the women's clinic you are seen by a Hispanic female doctor who speaks your language. You can walk in Monday through Sunday, 9 AM to 9 PM, or call to book your appointment."
          },
          {
                "question": "Do you offer obstetrics, breast exams and mammograms?",
                "answer": "Yes. There is an obstetrics service, and the pregnancy test and pregnancy ultrasound are done here. The breast exam is part of the visit along with the pelvic exam and the Pap smear, and you can ask about and request a mammogram at the same visit; the $79 women's check-up in promotions comes with the mammogram order."
          }
    ]
  },
  "prueba-embarazo": {
    "faqs": [
      {
        "question": "¿Qué tan confiable es la prueba de embarazo?",
        "answer": "Nuestras pruebas son confiables y las confirma personal médico; también podemos orientarte sobre los siguientes pasos."
      },
      {
        "question": "¿Necesito cita para la prueba de embarazo?",
        "answer": "No. Puede venir sin cita a la Fondren y hacerse la prueba de embarazo el día que lo necesite, entre 9 AM y 9 PM."
      },
      {
        "question": "¿Puedo hacerme la prueba de embarazo sin seguro?",
        "answer": "Sí. La prueba es de pago directo y a precio accesible; no le pedimos seguro médico."
      }
    ],
    "faqsEn": [
      {
        "question": "How reliable is the pregnancy test?",
        "answer": "Our tests are reliable and confirmed by medical staff; we can also guide you on next steps."
      },
      {
        "question": "Do I need an appointment for a pregnancy test?",
        "answer": "No. You can walk in at Fondren and take a pregnancy test the day you need it, between 9 AM and 9 PM."
      },
      {
        "question": "Can I get a pregnancy test without insurance?",
        "answer": "Yes. The test is self-pay and affordable; we don't ask for health insurance."
      }
    ]
  },
  "anticonceptivos": {
    "faqs": [
      {
        "question": "¿Qué métodos anticonceptivos ofrecen?",
        "answer": "Ofrecemos orientación, pastillas anticonceptivas e inyección, y te ayudamos a elegir el método adecuado para ti."
      },
      {
        "question": "¿Tengo que sacar cita para empezar un método anticonceptivo?",
        "answer": "No. Venga sin cita cualquier día entre 9 AM y 9 PM; en la consulta revisamos qué método le conviene más."
      },
      {
        "question": "¿Puedo conseguir anticonceptivos sin seguro?",
        "answer": "Sí. La consulta de planificación familiar es de pago directo; le decimos el costo del método antes de aplicarlo."
      }
    ],
    "faqsEn": [
      {
        "question": "What contraceptive methods do you offer?",
        "answer": "We offer guidance, birth control pills and the injection, and help you choose the right method for you."
      },
      {
        "question": "Do I need an appointment to start birth control?",
        "answer": "No. Walk in any day between 9 AM and 9 PM; during the visit we go over which method suits you best."
      },
      {
        "question": "Can I get birth control without insurance?",
        "answer": "Yes. The family planning visit is self-pay; we tell you the cost of the method before it's placed."
      }
    ]
  },
  "extraccion-implantes": {
    "faqs": [
      {
        "question": "¿Duele la extracción del implante?",
        "answer": "Se realiza con anestesia local, por lo que las molestias son mínimas. El procedimiento toma pocos minutos."
      },
      {
        "question": "¿Necesito cita para quitarme el implante del brazo?",
        "answer": "Puede venir sin cita de 9 AM a 9 PM; si prefiere asegurar la hora del retiro, llámenos y se la reservamos."
      },
      {
        "question": "¿Cuánto cuesta quitar el implante sin seguro?",
        "answer": "No necesita seguro. El retiro del implante se paga directo y le decimos el precio en recepción antes del procedimiento."
      }
    ],
    "faqsEn": [
      {
        "question": "Does implant removal hurt?",
        "answer": "It's done with local anesthesia, so discomfort is minimal. The procedure takes just a few minutes."
      },
      {
        "question": "Do I need an appointment to have my arm implant removed?",
        "answer": "You can walk in from 9 AM to 9 PM; if you'd rather lock in the time for the removal, call us and we'll reserve it."
      },
      {
        "question": "How much is implant removal without insurance?",
        "answer": "You don't need insurance. Implant removal is self-pay and we give you the price at the front desk before the procedure."
      }
    ]
  },
  "salud-hombre": {
    "faqs": [
          {
                "question": "¿Desde qué edad conviene revisar la próstata?",
                "answer": "El USPSTF sitúa la decisión sobre el PSA entre los 55 y los 69 años y recomienda hablarlo antes de hacerlo. Con antecedentes familiares o síntomas urinarios, la conversación se adelanta."
          },
          {
                "question": "¿Hay que ayunar para el perfil hormonal?",
                "answer": "Para las hormonas no suele hacer falta ayuno, pero sí conviene sacar la muestra por la mañana. Si en la misma visita se piden glucosa o colesterol, pregunta al llegar, porque esos sí pueden requerirlo."
          },
          {
                "question": "¿Se puede hacer todo en una sola visita?",
                "answer": "En la mayoría de los casos sí: consulta, toma de muestras y examen de orina se hacen el mismo día. Los resultados de laboratorio llegan después y se te explican cuando estén."
          },
          {
                "question": "¿Atienden sin seguro médico?",
                "answer": "Sí. No se necesita seguro y se acepta efectivo, débito y crédito. En promociones hay paquetes cerrados para hombres con el precio publicado."
          },
          {
                "question": "¿La consulta de urología también es para mujeres?",
                "answer": "Sí. Se atiende a hombres y a mujeres adultas con síntomas urinarios: ardor o dolor al orinar, infección urinaria o cálculos en los riñones. El examen de orina se hace en la clínica."
          },
          {
                "question": "¿Me atienden hoy mismo y con discreción?",
                "answer": "Sí. Se atiende el mismo día y sin cita previa, de lunes a domingo de 9 de la mañana a 9 de la noche, en español, con doctores hispanos que hablan tu idioma y con total discreción."
          }
    ],
    "faqsEn": [
          {
                "question": "At what age should the prostate be checked?",
                "answer": "The USPSTF places the PSA decision between ages 55 and 69 and recommends discussing it first. With a family history or urinary symptoms, that conversation happens earlier."
          },
          {
                "question": "Do I need to fast for the hormone panel?",
                "answer": "Fasting is usually not required for hormones, but a morning sample is better. If glucose or cholesterol are ordered in the same visit, ask when you arrive, because those may require it."
          },
          {
                "question": "Can everything be done in one visit?",
                "answer": "In most cases yes: the consultation, sample collection and urine testing happen the same day. Lab results come afterwards and are explained to you once they arrive."
          },
          {
                "question": "Do you see patients without insurance?",
                "answer": "Yes. No insurance is needed and cash, debit and credit are accepted. Promotions include set packages for men with the price published."
          },
          {
                "question": "Is the urology visit also for women?",
                "answer": "Yes. Men and adult women with urinary symptoms are seen: burning or pain when urinating, urinary infections or kidney stones. The urine test is done at the clinic."
          },
          {
                "question": "Can I be seen today, and discreetly?",
                "answer": "Yes. Patients are seen the same day without an appointment, Monday through Sunday from 9 AM to 9 PM, in Spanish, by Hispanic doctors who speak your language and with complete discretion."
          }
    ]
  },
  "examenes-sangre": {
    "faqs": [
      {
        "question": "¿En cuánto tiempo entregan los resultados?",
        "answer": "Depende del análisis: algunos se leen en la clínica y otros vienen del laboratorio. Te avisamos en cuanto llegan y te los explicamos en español, con el reporte impreso para llevarlo."
      },
      {
        "question": "¿Tengo que hacer cita para un análisis de sangre?",
        "answer": "No. Puede venir sin cita a tomarse la muestra cualquier día de 9 AM a 9 PM; si el análisis pide ayuno, le avisamos antes."
      },
      {
        "question": "¿Hacen análisis de sangre a pacientes sin seguro?",
        "answer": "Sí. Los análisis de sangre son de pago directo, sin seguro, y el precio se lo damos antes de tomar la muestra."
      }
    ],
    "faqsEn": [
      {
        "question": "How soon are results ready?",
        "answer": "In most cases results are ready the same day or very soon, and we explain them to you in Spanish."
      },
      {
        "question": "Do I need an appointment for a blood test?",
        "answer": "No. You can walk in for your blood draw any day from 9 AM to 9 PM; if the test requires fasting, we let you know beforehand."
      },
      {
        "question": "Do you do blood tests for patients without insurance?",
        "answer": "Yes. Blood tests are self-pay, no insurance needed, and we give you the price before the sample is taken."
      }
    ]
  },
  "infecciones-urinarias": {
    "faqs": [
      {
        "question": "¿Me dan el tratamiento para la infección de orina ese mismo día?",
        "answer": "Sí. El examen de orina se hace aquí mismo y, si confirma la infección, el médico le receta el tratamiento antes de que se vaya."
      },
      {
        "question": "¿Necesito cita si creo que tengo infección de orina?",
        "answer": "No. Si arde al orinar o va al baño muy seguido, venga sin cita a la Fondren entre 9 AM y 9 PM."
      },
      {
        "question": "¿Me atienden una infección urinaria sin seguro?",
        "answer": "Sí. La consulta y el examen de orina se pagan directo, sin seguro médico, con precio que le decimos antes."
      }
    ],
    "faqsEn": [
      {
        "question": "Will I get UTI treatment that same day?",
        "answer": "Yes. The urine test is done right here and, if it confirms an infection, the doctor prescribes your treatment before you leave."
      },
      {
        "question": "Do I need an appointment if I think I have a UTI?",
        "answer": "No. If it burns when you urinate or you're going very often, walk in at Fondren between 9 AM and 9 PM."
      },
      {
        "question": "Will you treat a urinary infection without insurance?",
        "answer": "Yes. The visit and the urine test are self-pay, no insurance needed, at a price we tell you first."
      }
    ]
  },
  "examen-heces": {
    "faqs": [
      {
        "question": "¿Cómo se toma la muestra de heces?",
        "answer": "Te entregamos un recipiente e instrucciones claras para recolectar la muestra en casa y traerla a la clínica."
      },
      {
        "question": "¿Hay que sacar cita para el examen de heces?",
        "answer": "No. Venga sin cita de 9 AM a 9 PM; le explicamos cómo tomar la muestra y dónde entregarla."
      },
      {
        "question": "¿Cuánto cuesta el examen de heces si no tengo seguro?",
        "answer": "El examen de heces es de pago directo; no le pedimos seguro y le damos el precio antes."
      }
    ],
    "faqsEn": [
      {
        "question": "How is the stool sample collected?",
        "answer": "We give you a container and clear instructions to collect the sample at home and bring it to the clinic."
      },
      {
        "question": "Do I need an appointment for a stool test?",
        "answer": "No. Walk in from 9 AM to 9 PM; we explain how to collect the sample and where to drop it off."
      },
      {
        "question": "How much is a stool test without insurance?",
        "answer": "The stool test is self-pay; we don't ask for insurance and we give you the price up front."
      }
    ]
  },
  "prueba-strep": {
    "faqs": [
      {
        "question": "¿Cuánto tarda el resultado del strep test?",
        "answer": "La prueba rápida de estreptococo da resultado en pocos minutos durante tu visita."
      },
      {
        "question": "¿Puedo llegar sin cita para la prueba de estreptococo?",
        "answer": "Sí. Si le duele mucho la garganta, venga sin cita cualquier día entre 9 AM y 9 PM y le hacemos la prueba rápida."
      },
      {
        "question": "¿Hacen la prueba de strep sin seguro?",
        "answer": "Sí. La prueba rápida de estreptococo se paga directo, sin seguro, a precio accesible."
      }
    ],
    "faqsEn": [
      {
        "question": "How long does the strep test take?",
        "answer": "The rapid strep test gives a result in just a few minutes during your visit."
      },
      {
        "question": "Can I walk in for a strep test?",
        "answer": "Yes. If your throat really hurts, come in without an appointment any day between 9 AM and 9 PM and we'll run the rapid test."
      },
      {
        "question": "Do you do strep tests without insurance?",
        "answer": "Yes. The rapid strep test is self-pay, no insurance needed, and affordably priced."
      }
    ]
  },
  "prueba-tuberculosis": {
    "faqs": [
      {
        "question": "¿Tengo que regresar para leer la prueba de TB?",
        "answer": "Sí, la prueba cutánea (PPD) se lee entre 48 y 72 horas después de aplicarla; te damos la cita de lectura."
      },
      {
        "question": "¿Necesito cita para la prueba de tuberculosis?",
        "answer": "Para aplicarla no: venga sin cita de 9 AM a 9 PM. La lectura sí tiene fecha, y se la damos al aplicarle la prueba."
      },
      {
        "question": "¿Cuánto cuesta la prueba de TB sin seguro?",
        "answer": "La prueba de tuberculosis es de pago directo, sin seguro; el precio incluye la aplicación y se lo decimos antes."
      }
    ],
    "faqsEn": [
      {
        "question": "Do I have to come back to read the TB test?",
        "answer": "Yes, the skin test (PPD) is read 48 to 72 hours after it's placed; we schedule your reading appointment."
      },
      {
        "question": "Do I need an appointment for a TB test?",
        "answer": "Not to have it placed: walk in from 9 AM to 9 PM. The reading does have a date, which we give you when the test is placed."
      },
      {
        "question": "How much is a TB test without insurance?",
        "answer": "The tuberculosis test is self-pay, no insurance needed; we tell you the price for placement beforehand."
      }
    ]
  },
  "enfermedades-transmision-sexual": {
    "faqs": [
      {
        "question": "¿Las pruebas son confidenciales?",
        "answer": "Sí, todas las pruebas de STD son completamente confidenciales y se realizan con respeto y sin juicios."
      },
      {
        "question": "¿Tengo que hacer cita para una prueba de ETS?",
        "answer": "No. Puede venir sin cita, de 9 AM a 9 PM; la consulta es privada y en español."
      },
      {
        "question": "¿Puedo hacerme pruebas de ETS sin seguro?",
        "answer": "Sí. Las pruebas de transmisión sexual son de pago directo y confidenciales; no necesita seguro médico."
      }
    ],
    "faqsEn": [
      {
        "question": "Is the testing confidential?",
        "answer": "Yes, all STD testing is completely confidential and done with respect and without judgment."
      },
      {
        "question": "Do I need an appointment for an STD test?",
        "answer": "No. You can walk in from 9 AM to 9 PM; the visit is private and in Spanish."
      },
      {
        "question": "Can I get STD testing without insurance?",
        "answer": "Yes. Sexually transmitted infection tests are self-pay and confidential; you don't need health insurance."
      }
    ]
  },
  "examen-alcohol-drogas": {
    "faqs": [
      {
        "question": "¿Me dan un comprobante del resultado para mi empleo?",
        "answer": "Sí. Al terminar le entregamos el documento con el resultado, listo para su empleador o el trámite que lo pidió."
      },
      {
        "question": "¿Necesito cita para el examen de drogas o alcohol?",
        "answer": "No. Venga sin cita cualquier día de 9 AM a 9 PM; traiga una identificación y, si su empleador le dio un formulario, también."
      },
      {
        "question": "¿Cuánto cuesta el examen de drogas sin seguro?",
        "answer": "El examen de alcohol y drogas se paga directo; no pedimos seguro y le decimos el precio en recepción."
      }
    ],
    "faqsEn": [
      {
        "question": "Do I get proof of the result for my job?",
        "answer": "Yes. When it's done we hand you the document with the result, ready for your employer or whoever asked for it."
      },
      {
        "question": "Do I need an appointment for a drug or alcohol test?",
        "answer": "No. Walk in any day from 9 AM to 9 PM; bring an ID and, if your employer gave you a form, bring that too."
      },
      {
        "question": "How much is a drug test without insurance?",
        "answer": "The alcohol and drug test is self-pay; we don't ask for insurance and we tell you the price at the front desk."
      }
    ]
  },
  "electrocardiograma": {
    "faqs": [
      {
        "question": "¿El electrocardiograma duele?",
        "answer": "No, es un estudio rápido y sin dolor; solo se colocan electrodos en la piel por unos minutos."
      },
      {
        "question": "¿Hay que hacer cita para un electrocardiograma?",
        "answer": "No. Si el médico lo indica en su consulta, el electrocardiograma se hace ese mismo día; venga sin cita de 9 AM a 9 PM."
      },
      {
        "question": "¿Me hacen un electrocardiograma sin seguro?",
        "answer": "Sí. El electrocardiograma es de pago directo, sin seguro médico, y le damos el precio antes."
      }
    ],
    "faqsEn": [
      {
        "question": "Does the EKG hurt?",
        "answer": "No, it's a fast, painless test; electrodes are simply placed on the skin for a few minutes."
      },
      {
        "question": "Do I need an appointment for an EKG?",
        "answer": "No. If the doctor orders it during your visit, the EKG is done that same day; walk in from 9 AM to 9 PM."
      },
      {
        "question": "Can I get an EKG without insurance?",
        "answer": "Yes. The EKG is self-pay, no health insurance needed, and we give you the price beforehand."
      }
    ]
  },
  "ultrasonido": {
    "faqs": [
      {
        "question": "¿El ultrasonido tiene radiación?",
        "answer": "No, el ultrasonido no usa radiación, por lo que es seguro incluso durante el embarazo."
      },
      {
        "question": "¿Necesito cita para un ultrasonido?",
        "answer": "Puede venir sin cita de 9 AM a 9 PM; si es un ultrasonido que pide preparación, como el abdominal, llame antes y le explicamos."
      },
      {
        "question": "¿Cuánto cuesta un ultrasonido sin seguro?",
        "answer": "El ultrasonido es de pago directo; no necesita seguro y le decimos el precio según el tipo de estudio."
      }
    ],
    "faqsEn": [
      {
        "question": "Does ultrasound use radiation?",
        "answer": "No, ultrasound uses no radiation, so it's safe even during pregnancy."
      },
      {
        "question": "Do I need an appointment for an ultrasound?",
        "answer": "You can walk in from 9 AM to 9 PM; if the ultrasound needs preparation, like an abdominal one, call ahead and we'll explain."
      },
      {
        "question": "How much is an ultrasound without insurance?",
        "answer": "The ultrasound is self-pay; you don't need insurance and we tell you the price based on the type of study."
      }
    ]
  },
  "examen-dot": {
    "faqs": [
      {
        "question": "¿Cuándo me entregan el certificado DOT?",
        "answer": "Si cumples los requisitos de FMCSA, el certificado se entrega al terminar el examen. Si la presión sale alta o hace falta un informe de tu especialista, se emite cuando esté resuelto."
      },
      {
        "question": "¿Tengo que hacer cita para el examen DOT?",
        "answer": "No. Venga sin cita cualquier día de 9 AM a 9 PM; traiga su licencia y la lista de medicamentos que toma."
      },
      {
        "question": "¿Cuánto cuesta el examen DOT sin seguro?",
        "answer": "El examen DOT se paga directo, sin seguro médico; le damos el precio en recepción antes de empezar."
      }
    ],
    "faqsEn": [
      {
        "question": "When do I get the DOT certificate?",
        "answer": "If you meet the FMCSA requirements, the certificate is issued at the end of the exam. If your blood pressure is high or a report from your specialist is needed, it is issued once that is resolved."
      },
      {
        "question": "Do I need an appointment for a DOT physical?",
        "answer": "No. Walk in any day from 9 AM to 9 PM; bring your license and a list of the medications you take."
      },
      {
        "question": "How much is a DOT physical without insurance?",
        "answer": "The DOT physical is self-pay, no health insurance needed; we give you the price at the front desk before we start."
      }
    ]
  },
  "examenes-inmigracion": {
    "faqs": [
      {
        "question": "¿La clínica tiene Civil Surgeon autorizado por USCIS?",
        "answer": "Sí, el examen lo realiza un médico autorizado (civil surgeon) y te entregamos el Formulario I-693 sellado."
      },
      {
        "question": "¿Necesito cita para el examen de inmigración?",
        "answer": "El examen I-693 está temporalmente pausado hasta nuevo aviso. Llámenos y le avisamos cuando vuelva a estar disponible."
      },
      {
        "question": "¿El examen de inmigración requiere seguro médico?",
        "answer": "No se necesita seguro: es un examen de pago directo. Por ahora el I-693 está temporalmente pausado hasta nuevo aviso."
      }
    ],
    "faqsEn": [
      {
        "question": "Does the clinic have a USCIS-authorized Civil Surgeon?",
        "answer": "Yes, the exam is performed by an authorized civil surgeon and we give you the sealed Form I-693."
      },
      {
        "question": "Do I need an appointment for the immigration exam?",
        "answer": "The I-693 exam is temporarily paused until further notice. Call us and we'll let you know when it's available again."
      },
      {
        "question": "Does the immigration exam require health insurance?",
        "answer": "No insurance is needed: it's a self-pay exam. For now the I-693 is temporarily paused until further notice."
      }
    ]
  },
  "vacunas": {
    "faqs": [
      {
        "question": "¿Qué vacunas aplican?",
        "answer": "Aplicamos la vacuna contra la influenza (flu) y el toxoide tetánico; pregúntanos cuál te conviene."
      },
      {
        "question": "¿Puedo vacunarme sin cita?",
        "answer": "Sí. Venga a la Fondren cualquier día de 9 AM a 9 PM y le aplicamos la vacuna que le corresponda."
      },
      {
        "question": "¿Me vacunan aunque no tenga seguro?",
        "answer": "Sí. Las vacunas son de pago directo y a precio accesible; no necesita seguro médico."
      }
    ],
    "faqsEn": [
      {
        "question": "Which vaccines do you give?",
        "answer": "We administer the influenza (flu) vaccine and tetanus toxoid; ask us which one you need."
      },
      {
        "question": "Can I get vaccinated without an appointment?",
        "answer": "Yes. Come to Fondren any day from 9 AM to 9 PM and we'll give you the vaccine you need."
      },
      {
        "question": "Will you vaccinate me if I don't have insurance?",
        "answer": "Yes. Vaccines are self-pay and affordable; you don't need health insurance."
      }
    ]
  },
  "sueros-vitaminados": {
    "faqs": [
      {
        "question": "¿Quién aplica el suero vitaminado?",
        "answer": "Lo aplica y supervisa personal médico, tras una breve evaluación para confirmar que el suero de vitamina B12 es adecuado para ti."
      },
      {
        "question": "¿Necesito cita para un suero vitaminado?",
        "answer": "No es necesario: atendemos sin cita de 9 AM a 9 PM. Antes del suero, el médico revisa si es adecuado para usted."
      },
      {
        "question": "¿Cuánto cuesta un suero vitaminado sin seguro?",
        "answer": "Los sueros vitaminados son de pago directo; no pedimos seguro y el precio se lo damos antes de aplicarlo."
      }
    ],
    "faqsEn": [
      {
        "question": "Who administers the vitamin IV?",
        "answer": "It's administered and monitored by medical staff, after a brief evaluation to confirm the vitamin B12 drip is right for you."
      },
      {
        "question": "Do I need an appointment for a vitamin IV?",
        "answer": "It's not necessary: we see walk-ins from 9 AM to 9 PM. Before the IV, the doctor checks whether it's right for you."
      },
      {
        "question": "How much is a vitamin IV without insurance?",
        "answer": "Vitamin IVs are self-pay; we don't ask for insurance and we give you the price before it's given."
      }
    ]
  },
  "suturas-heridas": {
    "faqs": [
      {
        "question": "¿Atienden heridas sin cita?",
        "answer": "Sí, atendemos cortes y heridas sin cita previa; entre más pronto, menor el riesgo de infección."
      },
      {
        "question": "¿Puedo ir sin cita si me corté y necesito puntos?",
        "answer": "Sí. Si la cortada necesita puntos, venga directo de 9 AM a 9 PM. Si sangra mucho o es muy profunda, vaya a emergencias."
      },
      {
        "question": "¿Cuánto cuestan los puntos de sutura sin seguro?",
        "answer": "Las suturas son de pago directo, sin seguro; le decimos el precio antes de cerrar la herida."
      }
    ],
    "faqsEn": [
      {
        "question": "Do you treat wounds without an appointment?",
        "answer": "Yes, we treat cuts and wounds on a walk-in basis; the sooner, the lower the risk of infection."
      },
      {
        "question": "Can I walk in if I got cut and need stitches?",
        "answer": "Yes. If the cut needs stitches, come straight in from 9 AM to 9 PM. If it bleeds heavily or is very deep, go to the emergency room."
      },
      {
        "question": "How much are stitches without insurance?",
        "answer": "Stitches are self-pay, no insurance needed; we tell you the price before closing the wound."
      }
    ]
  },
  "curacion-heridas": {
    "faqs": [
      {
        "question": "¿Me cambian el vendaje y revisan cómo va la herida?",
        "answer": "Sí. En cada visita limpiamos la herida, ponemos vendaje nuevo y revisamos que vaya cerrando bien, hasta que sane."
      },
      {
        "question": "¿Necesito cita para que me curen una herida?",
        "answer": "No. Venga sin cita cualquier día entre 9 AM y 9 PM para la curación o el cambio de vendaje."
      },
      {
        "question": "¿Puedo curarme una herida sin seguro?",
        "answer": "Sí. Las curaciones se pagan directo, sin seguro médico, y le damos el precio antes."
      }
    ],
    "faqsEn": [
      {
        "question": "Will you change my dressing and check how the wound is doing?",
        "answer": "Yes. At each visit we clean the wound, put on a fresh dressing and check that it's closing properly, until it heals."
      },
      {
        "question": "Do I need an appointment to have a wound treated?",
        "answer": "No. Walk in any day between 9 AM and 9 PM for wound care or a dressing change."
      },
      {
        "question": "Can I get wound care without insurance?",
        "answer": "Yes. Wound care is self-pay, no health insurance needed, and we give you the price first."
      }
    ]
  },
  "cirugias-menores": {
    "faqs": [
      {
        "question": "¿Qué cirugías menores realizan?",
        "answer": "Realizamos extracción de lunares, quistes y lipomas, entre otros procedimientos ambulatorios con anestesia local."
      },
      {
        "question": "¿Hay que sacar cita para una cirugía menor?",
        "answer": "Puede venir sin cita a la consulta de 9 AM a 9 PM; el médico revisa el caso y, si se puede, hace el procedimiento ese día."
      },
      {
        "question": "¿Cuánto cuesta una cirugía menor sin seguro?",
        "answer": "Las cirugías menores son de pago directo; no necesita seguro y le decimos el precio antes del procedimiento."
      }
    ],
    "faqsEn": [
      {
        "question": "What minor surgeries do you perform?",
        "answer": "We perform removal of moles, cysts and lipomas, among other outpatient procedures with local anesthesia."
      },
      {
        "question": "Do I need an appointment for a minor surgery?",
        "answer": "You can walk in for the visit from 9 AM to 9 PM; the doctor reviews the case and, if possible, does the procedure that day."
      },
      {
        "question": "How much is a minor surgery without insurance?",
        "answer": "Minor surgeries are self-pay; you don't need insurance and we tell you the price before the procedure."
      }
    ]
  },
  "drenaje-abscesos": {
    "faqs": [
      {
        "question": "¿El drenaje de un absceso duele?",
        "answer": "Se realiza con anestesia local para reducir las molestias y aliviar el dolor del absceso rápidamente."
      },
      {
        "question": "¿Puedo ir sin cita para drenar un absceso?",
        "answer": "Sí. Si tiene una bola roja, caliente y con dolor, venga sin cita de 9 AM a 9 PM para que el médico la revise."
      },
      {
        "question": "¿Cuánto cuesta drenar un absceso sin seguro?",
        "answer": "El drenaje de abscesos es de pago directo, sin seguro médico; el precio se lo damos antes."
      }
    ],
    "faqsEn": [
      {
        "question": "Does abscess drainage hurt?",
        "answer": "It's done with local anesthesia to reduce discomfort and quickly relieve the abscess pain."
      },
      {
        "question": "Can I walk in to have an abscess drained?",
        "answer": "Yes. If you have a red, hot, painful lump, come in without an appointment from 9 AM to 9 PM so the doctor can check it."
      },
      {
        "question": "How much is abscess drainage without insurance?",
        "answer": "Abscess drainage is self-pay, no health insurance needed; we give you the price beforehand."
      }
    ]
  },
  "unas-encarnadas": {
    "faqs": [
      {
        "question": "¿Cómo tratan la uña encarnada?",
        "answer": "Con un procedimiento sencillo y anestesia local retiramos la porción encarnada para aliviar el dolor."
      },
      {
        "question": "¿Necesito cita para una uña encarnada?",
        "answer": "No. Venga sin cita cualquier día de 9 AM a 9 PM; si la uña tiene pus o le duele mucho, mejor no espere."
      },
      {
        "question": "¿Cuánto cuesta tratar una uña encarnada sin seguro?",
        "answer": "El tratamiento de la uña encarnada se paga directo, sin seguro, y le decimos el precio antes."
      }
    ],
    "faqsEn": [
      {
        "question": "How do you treat an ingrown toenail?",
        "answer": "With a simple procedure and local anesthesia we remove the ingrown portion to relieve pain."
      },
      {
        "question": "Do I need an appointment for an ingrown toenail?",
        "answer": "No. Walk in any day from 9 AM to 9 PM; if the nail has pus or hurts a lot, it's best not to wait."
      },
      {
        "question": "How much is ingrown toenail treatment without insurance?",
        "answer": "Ingrown toenail treatment is self-pay, no insurance needed, and we tell you the price first."
      }
    ]
  },
  "farmacia": {
    "faqs": [
      {
        "question": "¿Puedo surtir mi receta en la misma clínica?",
        "answer": "Sí. En la Fondren la farmacia está dentro de la clínica: cuando el médico le receta algo en la consulta, lo recoge al salir, sin pasar a otra farmacia."
      },
      {
        "question": "¿Puedo traer una receta de otro doctor?",
        "answer": "No. Nuestra farmacia surte únicamente lo que recetan los médicos de La Caridad durante su visita; recetas de otras clínicas o doctores no se aceptan."
      },
      {
        "question": "¿Necesito cita para pasar por la farmacia?",
        "answer": "La farmacia atiende a los pacientes que salen de consulta, y la consulta es sin cita, de 9 AM a 9 PM todos los días."
      },
      {
        "question": "¿Los medicamentos son caros si no tengo seguro?",
        "answer": "No pedimos seguro: los medicamentos de nuestra farmacia se pagan directo y le decimos cuánto cuestan antes de entregárselos."
      }
    ],
    "faqsEn": [
      {
        "question": "Can I fill my prescription at the clinic itself?",
        "answer": "Yes. On Fondren the pharmacy is inside the clinic: when the doctor prescribes something during your visit, you pick it up on your way out, no other pharmacy needed."
      },
      {
        "question": "Can I bring a prescription from another doctor?",
        "answer": "No. Our pharmacy only fills what La Caridad's doctors prescribe during your visit; prescriptions from other clinics or doctors aren't accepted."
      },
      {
        "question": "Do I need an appointment to use the pharmacy?",
        "answer": "The pharmacy serves patients coming out of their visit, and visits are walk-in, 9 AM to 9 PM every day."
      },
      {
        "question": "Are the medicines expensive without insurance?",
        "answer": "We don't ask for insurance: medicines from our pharmacy are self-pay and we tell you what they cost before handing them over."
      }
    ]
  }
};

export function getServiceFAQs(slug: string, locale: string) {
  const data = SERVICE_FAQS[slug];
  if (!data) return [];
  return locale === "en" ? data.faqsEn : data.faqs;
}
