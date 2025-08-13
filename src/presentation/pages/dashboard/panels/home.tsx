import React, { useEffect, useState } from 'react'
import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from "@heroui/table";

import RobotHello from '@/presentation/assets/image/illustrations/bot.png'
import { Activity, Album, SquareActivity } from 'lucide-react'
import { Avatar } from '@heroui/avatar';
import { ScrollShadow } from '@heroui/scroll-shadow';
import { Chip } from '@heroui/chip';
// import NewsCard from '@/presentation/components/newsCard';
import newsData from '@/presentation/pages/dashboard/data/newsData.json';
import NotificationData from '@/presentation/pages/dashboard/data/notificationData.json';
// import NotificationCard from '@/presentation/components/NotificationCard';
import { Link } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { ArrowUp } from "lucide-react";


    // Ajouter ce composant séparément
const RealTimeCovidChart = () => {
	const [data, setData] = useState<Array<{ date: string; infections: number }>>([]);
	const [loading, setLoading] = useState(true);
  
	useEffect(() => {
	  const fetchData = async () => {
		try {
		  const response = await fetch('https://disease.sh/v3/covid-19/historical/all?lastdays=30');
		  const jsonData = await response.json();
		  
		  const formattedData = Object.entries(jsonData.cases).map(([date, cases], index, arr) => ({
			date: new Date(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }),
			infections: index > 0 ? (Number(cases) - Number(arr[index - 1][1])) : 0
		  })).slice(-14); // Garder les 14 derniers jours
  
		  setData(formattedData);
		} catch (error) {
		  console.error('Error fetching COVID data:', error);
		} finally {
		  setLoading(false);
		}
	  };
  
	  fetchData();
	  const interval = setInterval(fetchData, 3600000); // Actualiser toutes les heures
	  return () => clearInterval(interval);
	}, []);
  
	if (loading) return <div className='text-center pt-4'>Chargement...</div>;
  
	return (
	  <ResponsiveContainer width="100%" height="100%">
		<LineChart data={data}>
		  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
		  <XAxis 
			dataKey="date" 
			tick={{ fontSize: 10 }}
			interval={Math.ceil(data.length / 7)}
		  />
		  <YAxis hide />
		  <Tooltip 
			contentStyle={{ 
			  backgroundColor: '#fff',
			  border: 'none',
			  borderRadius: '8px',
			  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
			}}
		  />
		  <Line 
			type="monotone" 
			dataKey="infections" 
			stroke="#ff6b6b" 
			strokeWidth={1.5}
			dot={false}
			animationDuration={300}
		  />
		</LineChart>
	  </ResponsiveContainer>
	);
  };

// Ajouter ce composant séparément
const HealthNewsFeed = () => {
	const [news, setNews] = useState<Array<{
	  title: string;
	  url: string;
	  imageUrl: string;
	  date: string;
	  source: string;
	}>>([]);
	const [loading, setLoading] = useState(true);
  
	useEffect(() => {
	  const fetchNews = async () => {
		try {
		  const response = await fetch(
			`https://newsapi.org/v2/everything?q=epidemic+OR+pandemic+OR+virus&language=fr&sortBy=publishedAt&apiKey=1cd9a9e586de41968b1d9ebe89ef9a17`
		  );
		  
		  const data = await response.json();
		  
		  const filteredNews = data.articles
			.filter((article: any) => 
			  article.title.toLowerCase().includes('épidémi') ||
			  article.title.toLowerCase().includes('virus') ||
			  article.title.toLowerCase().includes('santé')
			)
			.slice(0, 10)
			.map((article: any) => ({
			  title: article.title,
			  url: article.url,
			  imageUrl: article.urlToImage || '/placeholder-health.jpg',
			  date: new Date(article.publishedAt).toLocaleDateString('fr-FR'),
			  source: article.source.name
			}));
  
		  setNews(filteredNews);
		} catch (error) {
		  console.error('Error fetching health news:', error);
		} finally {
		  setLoading(false);
		}
	  };
  
	  fetchNews();
	}, []);
  
	if (loading) {
	  return (
		<div className="flex gap-3">
		  {[...Array(4)].map((_, i) => (
			<div key={i} className="w-[200px] h-[150px] bg-gray-100 rounded-lg animate-pulse" />
		  ))}
		</div>
	  );
	}
  
	return (
	  <>
		{news.map((article, index) => (
		  <NewsCard
			key={index}
			imageUrl={article.imageUrl}
			title={article.title}
			date={article.date}
			source={article.source}
			url={article.url}
		  />
		))}
	  </>
	);
  };

  

  // Composant pour les notifications
const MadagascarEpidemicNotifications = () => {
	const [notifications, setNotifications] = useState<Array<{
	  epidemic: string;
	  region: string;
	  areaCovered: string;
	  status: 'red' | 'yellow' | 'green';
	  notificationDate: string;
	}>>([]);
	const [loadingNotif, setLoadingNotif] = useState(true);

	const provincesMadagascar = [
		"Antananarivo",
		"Antsiranana",
		"Fianarantsoa",
		"Mahajanga",
		"Toamasina",
		"Toliara",
		"Analamanga",
		"Bongolava",
		"Itasy",
		"Vakinankaratra",
		"Diana",
		"Sava",
		"Amoron'i Mania",
		"Atsimo-Atsinanana",
		"Atsimo-Andrefana",
		"Androy",
		"Anosy",
		"Atsinanana",
		"Boeny",
		"Ihorombe",
		"Melaky",
		"Menabe",
		"Vatovavy-Fitovinany"
	  ];
  
	useEffect(() => {

		const fetchCovidData = async () => {
			try {
			  const response = await fetch('https://disease.sh/v3/covid-19/countries/MG');
			  const data = await response.json();
		  
			  // Répartir les cas entre les provinces
			  const provincesData = provincesMadagascar.map((province) => {
				const cases = Math.floor(data.todayCases / provincesMadagascar.length * (0.8 + Math.random() * 0.4)); // Répartition aléatoire
				return {
				  epidemic: 'COVID-19',
				  region: province,
				  areaCovered: 'Province',
				  status: getStatusFromCases(cases),
				  notificationDate: new Date(data.updated).toLocaleDateString('fr-FR'),
				};
			  });
		  
			  // Ajouter les données nationales
			  provincesData.unshift({
				epidemic: 'COVID-19',
				region: 'Tout Madagascar',
				areaCovered: 'National',
				status: getStatusFromCases(data.todayCases),
				notificationDate: new Date(data.updated).toLocaleDateString('fr-FR'),
			  });
		  
			  setLoadingNotif(false);
			  return provincesData;
			} catch (error) {
			  console.error('Erreur de récupération des données COVID-19 :', error);
			  setLoadingNotif(false);
			  return null;
			}
		  };

		  const fetchData = async () => {
			const covidData = await fetchCovidData();
			if (covidData) {
			  setNotifications(covidData);
			}
		  };
  
	  fetchData();
	}, []);
  
	const getStatusFromCases = (cases: number): 'red' | 'yellow' | 'green' => {
		if (cases > 100) return 'red';
		if (cases > 50) return 'yellow';
		return 'green';
	  };
  
	if (loadingNotif) {
	  return (
		<div className="flex flex-col gap-2">
		  {[...Array(3)].map((_, i) => (
			<div key={i} className="h-20 bg-gray-100 rounded-lg animate-pulse" />
		  ))}
		</div>
	  );
	}
  
	return (
	  <>
		{notifications.map((notification, index) => (
		  <NotificationCard
			key={index}
			epidemic={notification.epidemic}
			region={notification.region}
			areaCovered={notification.areaCovered}
			status={notification.status}
			notificationDate={notification.notificationDate}
		  />
		))}
	  </>
	);
  };
  
  // Composant NotificationCard
  const NotificationCard = ({ epidemic, region, areaCovered, status, notificationDate }) => {
	const statusColor = {
	  red: 'bg-red-100 border-red-500',
	  yellow: 'bg-yellow-100 border-yellow-500',
	  green: 'bg-green-100 border-green-500',
	}[status];
  
	return (
	  <div className={`p-3 rounded-lg border-l-4 ${statusColor} shadow-sm hover:shadow-md transition-shadow`}>
		<div className="flex justify-between items-start">
		  <div>
			<h3 className="font-semibold">{epidemic}</h3>
			<p className="text-sm text-gray-600">{region} ({areaCovered})</p>
		  </div>
		  <span className={`text-xs px-2 py-1 rounded-full ${statusColor.replace('100', '500')} text-white`}>
			{status.toUpperCase()}
		  </span>
		</div>
		<p className="text-xs text-gray-500 mt-1">Mise à jour : {notificationDate}</p>
	  </div>
	);
  };
  
  // Modifier le composant NewsCard pour inclure le lien
  const NewsCard = ({ imageUrl, title, date, source, url }) => (
	<a 
	  href={url} 
	  target="_blank" 
	  rel="noopener noreferrer"
	  className="min-w-[200px] h-[190px] bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 block"
	>
	  <div className="relative h-full">
		<img 
		  src={imageUrl} 
		  alt={title}
		  className="w-full h-[100px] object-cover rounded-t-lg"
		  onError={(e) => {
			e.currentTarget.src = '/placeholder-health.jpg';
		  }}
		/>
		<div className="p-2">
		  <p className="text-xs text-gray-500 mb-1">{source} • {date}</p>
		  <h3 className="text-sm font-medium line-clamp-2">{title}</h3>
		</div>
	  </div>
	</a>
  );

  
  const StatusBadge = ({ status }) => {
	let color = 'default';
	if (status === 'Décès') color = 'danger';
	if (status === 'Infecté') color = 'warning';
	if (status === 'Guéri') color = 'success';
  
	return <Chip color={color}>{status}</Chip>;
  };


  
const UserList = [
	{ id: 1, name: 'John Doe', status: 'Décès' },
	{ id: 2, name: 'Jane Smith', status: 'Infecté' },
	{ id: 3, name: 'Alice Johnson', status: 'Guéri' },
	{ id: 4, name: 'Eddy Stevano', status: 'Guéri' },
	{ id: 5, name: 'Nat Stevah', status: 'Guéri' },
	{ id: 6, name: 'Steve Ali', status: 'Infecté' },
  ];


const epidemicsData = [
	{ id: 1, name: "Grippe", cases: 12000, deaths: 200, transmissionRate: "Modéré" },
	{ id: 2, name: "COVID-19", cases: 500000, deaths: 15000, transmissionRate: "Élevé" },
	{ id: 3, name: "Ebola", cases: 3500, deaths: 1800, transmissionRate: "Très élevé" },
  ];


const data = [
  { name: "", hours: 12 },
  { name: "", hours: 18 },
  { name: "", hours: 7 },
  { name: "", hours: 20 },
  { name: "", hours: 15 },
  { name: "", hours: 5 },
];
  

const homePanel = () => {
  return (
    <div className='h-full flex sm:flex-row flex-col'>
        <div className="left-side w-full pr-5">
			<div className="welcome-banner swipeFadeUp h-[170px] p-4 px-8 bg-gradient-to-r from-red-500 to-blue-700 rounded-2xl flex overflow-hidden">
				<div className='w-full'>
					<h1 className='font-bold text-xl text-white'>Re-bonjour, Edouardo Stevano</h1>
					<p className='text-[14px] text-white '>Face aux défis sanitaires, Sentinel est votre allié pour anticiper, surveiller et gérer efficacement les épidémies. Grâce à des outils innovants et une analyse en temps réel, notre plateforme vous aide à prendre des décisions rapides et éclairées pour protéger les populations.</p>
				</div>
				<img className='BotImage' src={RobotHello} alt="bot" />
			</div>

			<div className="resume swipeFadeUp">
				<div className="Activity  my-3 flex gap-2">
					<div className='w-[60%] h-[190px] overflow-hidden bg-white bg-opacity-65 backdrop-blur-sm rounded-2xl'>
						<div className='flex p-2 justify-between'>
							<h1>Dernier cas enregistrés : </h1>
							<SquareActivity />	
						</div>

						<ScrollShadow className='flex w-full px-4 gap-3 flex-wrap'>
						{UserList.map(user => (
							<div key={user.id} className='flex items-center space-x-2 mb-2'>
							<Avatar src={`https://i.pravatar.cc/150?img=${user.id}`} />
							<div className='flex flex-col'>
								<span className="truncate w-[80px]">{user.name}</span>
								<StatusBadge status={user.status} />
							</div>
							</div>
						))}
						</ScrollShadow>
					</div>

					<div className='w-[40%] h-[190px] bg-white bg-opacity-85 rounded-2xl'>
					<div className='flex flex-col p-2 justify-between h-full'>
						<div className='flex justify-between items-center mb-2'>
						<h1 className='font-semibold text-lg'>Activité Mondiale</h1>
						<Album />
						</div>

						<div className='h-[120px]'>
						<RealTimeCovidChart />
						</div>
					</div>
					</div>
				</div>
			</div>

			<div className="resume swipeFadeUp">
				<div className="Activity my-3 flex gap-2">
					<div className='w-[43%] resumed h-[230px] bg-white bg-opacity-65 backdrop-blur-sm rounded-2xl'>
						<div className='flex  rounded-2xl p-2 justify-between'>
							<h1>Resumé: </h1>

						</div>
						
						<div className='w-[60%] flex-auto mx-auto'>
							<div className="flex justify-between items-center">
								<h2 className="text-lg font-semibold">Activity</h2>
								<div className="flex items-center text-green-500 text-sm font-semibold">
								<ArrowUp size={14} /> 24%
								</div>
							</div>
							<div className="mt-2 h-28">
								<ResponsiveContainer width="100%" height="100%">
								<BarChart data={data}>
									<XAxis hide={true} />
									<YAxis hide={true} domain={[0, 20]} />
									<Bar dataKey="hours" fill="#ff4b8b" radius={[5, 5, 0, 0]} />
								</BarChart>
								</ResponsiveContainer>
							</div>
						</div>

					</div>

					<div className='w-[70%] h-[230px] bg-white bg-opacity-65 backdrop-blur-sm rounded-2xl'>
						<div className='flex flex-col p-2 justify-between'>
							<div className='flex justify-between'>
								<h1>Statistiques : </h1>
								<Activity />
							</div>

							<div>
								<Table aria-label="Tableau d'activité des épidémies" shadow="sm">
									<TableHeader>
										<TableColumn>Maladie</TableColumn>
										<TableColumn>Cas</TableColumn>
										<TableColumn>Décès</TableColumn>
										<TableColumn>Taux de Transmission</TableColumn>
									</TableHeader>
									<TableBody>
										{epidemicsData.map((epidemic) => (
										<TableRow key={epidemic.id}>
											<TableCell>{epidemic.name}</TableCell>
											<TableCell>{epidemic.cases.toLocaleString()}</TableCell>
											<TableCell>{epidemic.deaths.toLocaleString()}</TableCell>
											<TableCell>{epidemic.transmissionRate}</TableCell>
										</TableRow>
										))}
									</TableBody>
								</Table>
							</div>
						</div>
					</div>

				</div>
			</div>
        </div>

		<div className="right-side swipeFadeDown w-[500px]">
			<div className='notif'>
				<div className='Head'>
					<h1 className='text-md font-bold font-poppins'>Actualités Santé : </h1>

					<ScrollShadow hideScrollBar orientation="horizontal" className='flex overflow-x-auto gap-3 max-w-[330px] h-[200px] py-3 flex-nowrap'>
						<HealthNewsFeed />
					</ScrollShadow>
				</div>

				<div className='Head mt-2'>
					<h1 className='text-md font-bold font-poppins'>Notifications : </h1>

					<ScrollShadow hideScrollBar className='flex h-[360px] overflow-x-auto gap-2 py-3 flex-col'>
						<MadagascarEpidemicNotifications />
					</ScrollShadow>
				</div>

			</div>
        </div>
    </div>
  )
}

export default homePanel
