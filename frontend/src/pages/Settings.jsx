import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import SecondaryNav from '../components/SecondaryNav.jsx';
import './Project.css';

export default function Settings() {
	const { projectId } = useParams();
	console.log('Project ID from route:', projectId);
	
	// get project data based on projectId
	const [projectData, setProjectData] = useState(null);

	useEffect(() => {
		if (!projectId || Number.isNaN(Number(projectId))) {
			console.error('Invalid project ID in route:', projectId);
			return;
		}

		const fetchProject = async () => {
			try {
				console.log('Fetching project with ID:', projectId);
				const data = await getProjectById(projectId);
				setProjectData(data);
			} catch (error) {
				console.error('Failed to fetch project:', error);
			}
		};
		
		fetchProject();
	}, [projectId]);

	const projectName = projectData?.name || 'Project';


	const deleteProject = async (projectId) => {


	return (
		<>
			<SecondaryNav currentView="settings" />

			<div className="page-container">
				<div className='project-content'>
					<h1>{projectName}</h1>
					<p className='tagline'>Project Settings</p>


					<button className='btn-secondary' onClick={() => deleteProject(projectId)}>
						Delete Project
					</button>
				

				</div>
			</div>
		</>
	);
}
