<script>
</script>

<template>
    <div class="footer">
        <div class="upper-row">
            <div class="social-media">
                <img src="/footer/facebook-icon.svg" class="icon"/>
                <img src="/footer/instagram-icon.svg" class="icon"/>
                <img src="/footer/linkedin-icon.svg" class="icon"/>
                <img src="/footer/x-icon.svg" class="icon"/>
            </div>
            <div class="contact">
                <p>(+351) 932 423 123</p>
                <p>support@realtyanalytics.com</p>
            </div>
        </div>
        <hr class="footer-divider">
        <div class="lower-row">
            <img src="/shared/realty-analytics-logo.svg" class="footer-logo"/>
            <p class="copyright">Copyright © 2025 Realty Analytics All Rights Reserved</p>
        </div>
    </div> 
</template>

<style scoped>

    .footer {
        background-color: var(--secondary-color-background);
        color: var(--primary-color-text);
        height: 177px;
        width: 100%;
        display: flex;
        flex-direction: column;
        bottom: 0;
        left: 0;
        z-index: 100;
        font-family: 'Inria Serif', serif;
    }

    .upper-row{
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        padding: 20px 80px 5px;
    }

    .social-media{
        display: flex;
        flex-direction: row;
        gap: 3px;
        padding-top: 25px;
    }

    .icon{
        height: 36px;
        width: 36px;
        cursor: pointer;
    }

    .contact{
        font-size: 14px;
    }

    .footer-divider{
        border: 1px solid #004054;
        margin: 0 70px;
    }

    .lower-row{
        display: flex;
        flex-direction: row;
        justify-content: center;
        padding-top: 15px;
    }

    .footer-logo{
        max-height: 35px;
        width: auto;
        padding-top: 3px;
    }

    .copyright{
        margin-left: -45px;
    }

</style>