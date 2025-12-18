
# Deploy no Render — Flight Deals Verificados

## Passo a passo
1) Crie conta em https://render.com e faça login.
2) Clique em **New + → Web Service**.
3) Escolha **Upload** e envie este ZIP do projeto.
4) Na configuração:
   - **Environment**: Python
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python backend/app.py`
5) Adicione variáveis de ambiente:
   - `AMADEUS_ID` = seu Client ID
   - `AMADEUS_SECRET` = seu Client Secret
6) Clique em **Create Web Service** e aguarde o deploy.
7) Ao final, o Render mostrará uma **URL pública**. Acesse e veja o site.

### Dicas
- Se desejar dados reais, forneça `AMADEUS_ID/SECRET` válidos. Sem isso, o site roda com dados de demonstração.
- Você pode editar `backend/sample_offers.json` para personalizar as ofertas exibidas.

