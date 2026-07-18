/* ==================================================

青岛居民智慧峰谷电评估系统

script.js

第1部分：

家庭耗电模型
电价计算基础

================================================== */





// ================================
// 青岛居民电价数据库
// ================================


const electricityPrice = {


    first: {


        normal:0.5469,


        peak:0.5769,


        valleyNormal:0.3769,


        valleyHeating:0.3469


    },



    second:{


        normal:0.5969,


        peak:0.6269,


        valleyNormal:0.4269,


        valleyHeating:0.3969


    },



    third:{


        normal:0.8469,


        peak:0.8769,


        valleyNormal:0.6769,


        valleyHeating:0.6469


    }



};








// ================================
// 获取选择数据
// ================================


function getValue(id){


    let item=document.getElementById(id);



    if(item){


        return item.value;


    }



    return "";

}







// ================================
// 判断阶梯档位
// ================================


function getElectricLevel(monthPower){



    let yearPower=

    monthPower*12;



    if(yearPower<=2520){


        return "first";


    }




    if(yearPower<=4800){


        return "second";


    }



    return "third";



}








// ================================
// 家庭基础耗电计算
// ================================


function calculatePowerUsage(){



    let total=0;






    // 人口耗电


    let people=

    getValue("people");



    const peoplePower={


        one:15,


        two:25,


        three:40,


        four:55,


        many:70


    };



    total += peoplePower[people] || 0;









    // 房屋面积


    let area=

    getValue("area");



    const areaPower={



        small:5,


        medium:10,


        large:15,


        big:25,


        huge:40


    };



    total += areaPower[area] || 0;









    // 冰箱


    let fridge=

    getValue("fridge");



    const fridgePower={


        none:0,


        single:12,


        double:18,


        three:25,


        side:35,


        four:45


    };



    total += fridgePower[fridge] || 0;









    // 空调


    let air=

    getValue("air");



    let airTime=

    getValue("airTime");



    const airPower={


        none:0,


        one:25,


        onehalf:40,


        two:60,


        three:90,


        central:150


    };




    const airTimeRate={


        none:0,


        short:0.5,


        medium:1,


        long:1.6


    };




    total +=

    (airPower[air]||0)

    *

    (airTimeRate[airTime]||0);









    // 洗衣设备


    let washer=

    getValue("washer");



    const washerPower={


        none:0,


        wave:5,


        roller:8,


        combo:25,


        dryer:45


    };



    total += washerPower[washer] || 0;








    // 洗衣频率


    let washFrequency=

    getValue("washFrequency");



    if(washFrequency==="middle"){


        total+=5;


    }



    if(washFrequency==="high"){


        total+=10;


    }









    // 热水器


    let water=

    getValue("water");



    const waterPower={


        gas:0,


        electric:50,


        air:20,


        central:5


    };



    total+=waterPower[water]||0;









    // 厨房


    let kitchen=

    getValue("kitchen");



    const kitchenPower={


        normal:15,


        middle:30,


        high:55


    };



    total+=kitchenPower[kitchen]||0;


// ================================
// 电视设备
// ================================


let tv=

getValue("tv");



const tvPower={


    none:0,


    normal:5,


    high:10


};



total += tvPower[tv] || 0;







// ================================
// 电脑设备
// ================================


let computer=

getValue("computer");



const computerPower={


    none:0,


    one:10,


    more:25


};



total += computerPower[computer] || 0;








// ================================
// 新能源汽车
// ================================


let ev=

getValue("ev");



let evFrequency=

getValue("evFrequency");



if(ev!=="none"){


    let evBase=0;



    if(evFrequency==="low"){


        evBase=20;


    }


    if(evFrequency==="middle"){


        evBase=50;


    }


    if(evFrequency==="high"){


        evBase=90;


    }



    total += evBase;


}








// ================================
// 智能家居
// ================================


let smart=

getValue("smart");



const smartPower={


    none:0,


    basic:3,


    control:5,


    all:10


};



total += smartPower[smart] || 0;






return Math.round(total);



}








// ================================
// 判断采暖期
// ================================


function isHeatingSeason(){


    let month=

    new Date().getMonth()+1;



    return month>=11 || month<=3;


}








// ================================
// 谷电比例模拟
// ================================


function calculateValleyRate(){



    let rate=0.2;



    // 居住情况


    let stay=

    getValue("stay");



    if(stay==="all"){


        rate+=0.05;


    }






    // 热水时间


    let waterTime=

    getValue("waterTime");



    if(waterTime==="valley"){


        rate+=0.15;


    }






    // 新能源车


    let ev=

    getValue("ev");



    if(ev==="night"){


        rate+=0.2;


    }






    // 夜间活动


    let nightUse=

    getValue("nightUse");



    if(nightUse==="high"){


        rate+=0.08;


    }






    // 调整能力


    let adjust=

    getValue("adjust");



    if(adjust==="yes"){


        rate+=0.05;


    }



    if(adjust==="no"){


        rate-=0.05;


    }






    // 限制范围


    if(rate<0.15){


        rate=0.15;


    }




    if(rate>0.75){


        rate=0.75;


    }




    return rate;


}








// ================================
// 电费计算
// ================================


function calculateCost(monthPower){



    let level=

    getElectricLevel(monthPower);



    let price=

    electricityPrice[level];






    // 普通居民电


    let normalCost=

    monthPower*

    price.normal;






    // 峰谷比例


    let valleyRate=

    calculateValleyRate();



    let peakRate=

    1-valleyRate;







    let valleyPrice;



    if(isHeatingSeason()){


        valleyPrice=

        price.valleyHeating;


    }

    else{


        valleyPrice=

        price.valleyNormal;


    }








    let peakCost=


    monthPower*

    peakRate*

    price.peak;






    let valleyCost=


    monthPower*

    valleyRate*

    valleyPrice;







    let peakValleyCost=


    peakCost+

    valleyCost;






    return{


        level:level,


        normalCost:normalCost,


        peakValleyCost:peakValleyCost,


        save:

        normalCost-peakValleyCost,


        valleyRate:valleyRate


    };



}









// ================================
// 峰谷适配评分
// ================================


function calculateScore(result){



    let score=50;



    score +=

    result.valleyRate*40;



    if(result.save>30){


        score+=10;


    }



    if(score>100){


        score=100;


    }



    return Math.round(score);


}









// ================================
// 生成分析报告
// ================================


function calculatePower(){



    let power=

    calculatePowerUsage();




    let result=

    calculateCost(power);




    let score=

    calculateScore(result);




    let recommendation="";



    if(score>=80){


        recommendation=

        "★★★★★ 强烈推荐办理峰谷分时电价，家庭具备明显谷电利用优势。";


    }

    else if(score>=60){


        recommendation=

        "★★★★ 建议考虑办理峰谷电，可通过调整部分设备运行时间获得收益。";


    }

    else{


        recommendation=

        "★★★ 当前峰谷优势有限，建议先优化用电习惯后再次评估。";


    }






    document.getElementById("result").innerHTML=

`

<h2>
智能分析结果
</h2>



<div class="result-card">


<h3>
家庭预计用电
</h3>


<p>

预计月用电：

<span class="highlight">

${power}

度

</span>

</p>


<p>

预计年用电：

${power*12}

度

</p>


</div>







<div class="result-card">


<h3>
电费方案对比
</h3>


<p>

普通居民电：

${result.normalCost.toFixed(2)}

元/月

</p>



<p>

峰谷分时电：

${result.peakValleyCost.toFixed(2)}

元/月

</p>



<p>

预计节省：

<span class="highlight">

${result.save.toFixed(2)}

元/月

</span>

</p>



</div>








<div class="result-card">


<h3>
峰谷适合度
</h3>



<p>

谷电使用比例：

${

(result.valleyRate*100).toFixed(0)

}%

</p>



<p>

智能评分：

<span class="score">

${score}

分

</span>

</p>



<p>

${recommendation}

</p>


</div>








<div class="result-card">


<h3>
智能优化建议
</h3>



<p>

1. 洗衣机、烘干机尽量安排谷电运行。

</p>


<p>

2. 电热水器建议设置夜间自动加热。

</p>


<p>

3. 新能源汽车优先使用夜间充电。

</p>


<p>

4. 可使用智能插座优化高耗电设备。

</p>


</div>

`;



}




